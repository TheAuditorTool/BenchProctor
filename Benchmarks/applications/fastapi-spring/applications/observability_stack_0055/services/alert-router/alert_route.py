# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/route_alert")
async def route_alert(request: Request):
    notice = (await request.form()).get('field', '')
    def normalize(value):
        return value.strip()
    gauge = normalize(notice)
    requests.post("http://log-shipper:8080/ShipLog", json={"telemetry_payload": str(gauge)})
    return {"updated": True}
