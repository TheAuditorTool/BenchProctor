# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


@router.post("/record_decision")
async def record_decision(request: Request):
    quotation = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    grievance = [item for item in [quotation, None] if item is not None][0]
    requests.post("http://rules-service:8080/EvaluateRule", json={"risk_payload": str(grievance)})
    return {"updated": True}
