CRISIS_SCENARIOS = [
    {
        "id": "speaker-cancelled",
        "label": "Speaker Cancelled",
        "severity": "HIGH",
        "timeToRecover": "42 sec",
        "summary": "Headline AI Summit keynote dropped 90 minutes prior to stage call.",
        "affected": [
            "Main Auditorium · 14:00",
            "720 Registered Attendees",
            "AV Crew Team B",
        ],
        "actions": [
            "Promoted standby Fireside Panel with alumni founder from waitlist.",
            "Shifted Workshop Track #4 forward to absorb the 45-minute gap.",
            "Broadcast updated schedule alert to all 720 ticket holders.",
        ],
        "impact": {
            "eventsPreserved": "30 / 30",
            "budgetDelta": "+₹0",
            "satisfaction": "96%",
        },
    },
    {
        "id": "close-venues",
        "label": "Close Two Venues",
        "severity": "CRITICAL",
        "timeToRecover": "1 min 18 sec",
        "summary": "Heavy rain forced immediate closure of Open Amphitheatre and Lawn Stage.",
        "affected": ["6 Scheduled Events", "1,850 Attendees", "14 Volunteers"],
        "actions": [
            "Re-assigned 4 high-priority events to Indoor Arena & Seminar Halls A/B.",
            "Merged two overlapping acoustic sessions into a combined showcase.",
            "Redeployed 14 outdoor volunteers to indoor wayfinding and crowd control.",
        ],
        "impact": {
            "eventsPreserved": "29 / 30",
            "budgetDelta": "-₹18,500",
            "satisfaction": "92%",
        },
    },
    {
        "id": "sponsor-withdrawn",
        "label": "Sponsor Withdrawn",
        "severity": "HIGH",
        "timeToRecover": "58 sec",
        "summary": "Tier-1 beverage partner exited 48 hours before opening ceremony.",
        "affected": [
            "₹1,20,000 Funding Gap",
            "Main Stage Branding",
            "Refreshment Zone",
        ],
        "actions": [
            "Activated contingency reserve buffer of ₹75,000 without touching talent.",
            "Upgraded two Tier-2 sponsors to co-presenting main stage slots.",
            "Converted VIP lounge signage to modular digital displays.",
        ],
        "impact": {
            "eventsPreserved": "30 / 30",
            "budgetDelta": "-₹45,000 net",
            "satisfaction": "94%",
        },
    },
    {
        "id": "budget-cut",
        "label": "Reduce Budget by 30%",
        "severity": "CRITICAL",
        "timeToRecover": "1 min 45 sec",
        "summary": "Total operating budget slashed from ₹5,00,000 to ₹3,50,000 overnight.",
        "affected": ["₹1,50,000 Cut Required", "12 Vendor Contracts", "Stage Production"],
        "actions": [
            "Consolidated lighting & sound rigs across adjacent stages to save ₹68,000.",
            "Switched print collateral to QR-first digital passes, saving ₹32,000.",
            "Renegotiated catering minimums & trimmed non-peak decor by ₹50,000.",
        ],
        "impact": {
            "eventsPreserved": "28 / 30",
            "budgetDelta": "₹3,50,000 exact",
            "satisfaction": "91%",
        },
    },
]
