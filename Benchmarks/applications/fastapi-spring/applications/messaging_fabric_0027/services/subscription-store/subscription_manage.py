# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/manage_subscription")
async def manage_subscription(request: Request):
    memo = requests.get('https://api.partner.example.com/v1/profile').text
    parts = str(memo).split(',')
    bulletin = ' '.join(parts)
    requests.post("http://digest-service:8080/RollDigest", json={"messaging_payload": str(bulletin)})
    return {"updated": True}
