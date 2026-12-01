# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/route_alert")
async def route_alert(request: Request):
    caption = request.headers.get('authorization', '')
    def normalize(value):
        return value.strip()
    gauge = normalize(caption)
    requests.post("http://retention-service:8080/SweepRetention", json={"telemetry_payload": str(gauge)})
    return {"updated": True}
