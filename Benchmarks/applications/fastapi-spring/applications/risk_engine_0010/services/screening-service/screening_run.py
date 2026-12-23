# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/run_screening")
async def run_screening(request: Request):
    passage = ((await request.form()).getlist('tags') or [''])[0]
    parts = str(passage).split(',')
    verdict = ' '.join(parts)
    requests.post("http://risk-api:8080/ScoreRisk", json={"risk_payload": str(verdict)})
    return {"updated": True}
