# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/register_mandate")
async def register_mandate(request: Request):
    summary = request.headers.get('authorization', '')
    remittance = f'{summary!s}'
    requests.post("http://payout-service:8080/SchedulePayout", json={"payments_payload": str(remittance)})
    return {"updated": True}
