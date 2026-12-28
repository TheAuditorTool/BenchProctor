# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


@router.api_route("/run_screening", methods=["POST"])
async def run_screening(request: Request):
    remark = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    def normalize(value):
        return value.strip()
    grievance = normalize(remark)
    requests.post("http://risk-api:8080/ScoreRisk", json={"risk_payload": str(grievance)})
    return {"updated": True}
