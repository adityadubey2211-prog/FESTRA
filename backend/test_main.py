import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient

from backend.main import app


class FestraApiTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        self.database_override = patch.dict(
            os.environ,
            {"FESTRA_DATABASE_PATH": str(Path(self.temp_dir.name) / "test.db")},
        )
        self.database_override.start()
        self.client_context = TestClient(app)
        self.client = self.client_context.__enter__()

    def tearDown(self) -> None:
        self.client_context.__exit__(None, None, None)
        self.database_override.stop()
        self.temp_dir.cleanup()

    def test_scenarios_are_seeded_and_available(self) -> None:
        response = self.client.get("/api/scenarios")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.json()["items"]), 4)
        self.assertEqual(response.json()["items"][0]["id"], "speaker-cancelled")

    def test_simulation_is_saved_and_returned_in_history(self) -> None:
        response = self.client.post(
            "/api/simulations",
            json={"scenario_id": "close-venues"},
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json()["scenario_label"], "Close Two Venues")

        history = self.client.get("/api/simulations")
        self.assertEqual(history.status_code, 200)
        self.assertEqual(len(history.json()["items"]), 1)
        self.assertEqual(history.json()["items"][0]["scenario_id"], "close-venues")

    def test_unknown_scenario_is_not_saved(self) -> None:
        response = self.client.post(
            "/api/simulations",
            json={"scenario_id": "not-a-scenario"},
        )

        self.assertEqual(response.status_code, 404)
        self.assertEqual(self.client.get("/api/simulations").json()["items"], [])


if __name__ == "__main__":
    unittest.main()
