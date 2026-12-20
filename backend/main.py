import json
import os
import sqlite3
from collections.abc import AsyncGenerator
from contextlib import asynccontextmanager, closing
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException, Query
from pydantic import BaseModel, Field

from backend.seed_data import CRISIS_SCENARIOS


def get_database_path() -> Path:
    configured_path = os.environ.get("FESTRA_DATABASE_PATH")
    if configured_path:
        return Path(configured_path)
    return Path(__file__).with_name("festra.db")


def connect_database() -> sqlite3.Connection:
    connection = sqlite3.connect(get_database_path(), timeout=5)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def initialize_database() -> None:
    database_path = get_database_path()
    database_path.parent.mkdir(parents=True, exist_ok=True)

    with closing(connect_database()) as connection:
        connection.executescript(
            """
            CREATE TABLE IF NOT EXISTS scenarios (
                id TEXT PRIMARY KEY,
                label TEXT NOT NULL,
                payload TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS simulation_runs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                scenario_id TEXT NOT NULL REFERENCES scenarios(id),
                created_at TEXT NOT NULL
            );
            """
        )
        connection.executemany(
            "INSERT OR IGNORE INTO scenarios (id, label, payload) VALUES (?, ?, ?)",
            [
                (scenario["id"], scenario["label"], json.dumps(scenario, ensure_ascii=False))
                for scenario in CRISIS_SCENARIOS
            ],
        )
        connection.commit()


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncGenerator[None, None, None]:
    initialize_database()
    yield


app = FastAPI(title="Festra API", version="1.0.0", lifespan=lifespan)


class SimulationRequest(BaseModel):
    scenario_id: str = Field(min_length=1, max_length=100)


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/scenarios")
def list_scenarios() -> dict[str, list[dict[str, Any]]]:
    with closing(connect_database()) as connection:
        rows = connection.execute(
            "SELECT payload FROM scenarios ORDER BY rowid"
        ).fetchall()
    return {"items": [json.loads(row["payload"]) for row in rows]}


@app.post("/api/simulations", status_code=201)
def create_simulation(request: SimulationRequest) -> dict[str, Any]:
    with closing(connect_database()) as connection:
        scenario = connection.execute(
            "SELECT id, label FROM scenarios WHERE id = ?",
            (request.scenario_id,),
        ).fetchone()
        if scenario is None:
            raise HTTPException(status_code=404, detail="Scenario not found")

        created_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
        cursor = connection.execute(
            "INSERT INTO simulation_runs (scenario_id, created_at) VALUES (?, ?)",
            (scenario["id"], created_at),
        )
        connection.commit()

    return {
        "id": cursor.lastrowid,
        "scenario_id": scenario["id"],
        "scenario_label": scenario["label"],
        "created_at": created_at,
    }


@app.get("/api/simulations")
def list_simulations(
    limit: int = Query(default=10, ge=1, le=50),
) -> dict[str, list[dict[str, Any]]]:
    with closing(connect_database()) as connection:
        rows = connection.execute(
            """
            SELECT simulation_runs.id, simulation_runs.scenario_id,
                   scenarios.label AS scenario_label, simulation_runs.created_at
            FROM simulation_runs
            JOIN scenarios ON scenarios.id = simulation_runs.scenario_id
            ORDER BY simulation_runs.id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()
    return {"items": [dict(row) for row in rows]}
