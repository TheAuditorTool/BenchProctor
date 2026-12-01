# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/ship_log")
async def ship_log(request: Request):
    subtitle = (await request.form()).get('field', '')
    def normalize(value):
        return value.strip()
    gauge = normalize(subtitle)
    requests.post("http://alert-router:8080/RouteAlert", json={"telemetry_payload": str(gauge)})
    return {"updated": True}
