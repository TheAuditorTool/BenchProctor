# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/record_decision")
async def record_decision(request: Request):
    paragraph = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    form = FormData(payload=paragraph)
    verdict = form.payload
    requests.post("http://risk-api:8080/ScoreRisk", json={"risk_payload": str(verdict)})
    return {"updated": True}
