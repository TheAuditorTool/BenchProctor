# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


@router.post("/triage_alert")
async def triage_alert(request: Request):
    headline = db.fetch_one('SELECT text FROM comments LIMIT 1')
    def normalize(value):
        return value.strip()
    verdict = normalize(headline)
    requests.post("http://risk-api:8080/ScoreRisk", json={"risk_payload": str(verdict)})
    return {"updated": True}
