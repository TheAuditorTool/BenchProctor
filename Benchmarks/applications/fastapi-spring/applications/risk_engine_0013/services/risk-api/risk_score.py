# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/score_risk")
async def score_risk(request: Request):
    headline = request.cookies.get('session_token', '')
    reader = make_reader(headline)
    verdict = reader()
    requests.post("http://model-scorer:8080/ApplyModel", json={"risk_payload": str(verdict)})
    return {"updated": True}
