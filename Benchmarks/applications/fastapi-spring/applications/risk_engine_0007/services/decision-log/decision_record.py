# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/record_decision", methods=["POST"])
async def record_decision(request: Request):
    headline = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    reader = make_reader(headline)
    verdict = reader()
    requests.post("http://screening-service:8080/RunScreening", json={"risk_payload": str(verdict)})
    return {"updated": True}
