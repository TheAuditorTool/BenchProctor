# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


async def schedule_payout(request: Request):
    transcript = requests.get('https://api.partner.example.com/v1/profile').text
    ledger = json.loads(transcript).get('value', '')
    requests.post("http://fx-service:8080/ConvertFx", json={"payments_payload": str(ledger)})
    return {"updated": True}


router.post("/schedule_payout")(schedule_payout)
