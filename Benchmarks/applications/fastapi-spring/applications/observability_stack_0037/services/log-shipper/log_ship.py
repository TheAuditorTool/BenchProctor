# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


@router.api_route("/ship_log", methods=["POST"])
async def ship_log(request: Request):
    snippet = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    def normalize(value):
        return value.strip()
    gauge = normalize(snippet)
    requests.post("http://alert-router:8080/RouteAlert", json={"telemetry_payload": str(gauge)})
    return {"updated": True}
