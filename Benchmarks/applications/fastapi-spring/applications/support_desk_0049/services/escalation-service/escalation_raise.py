# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/raise_escalation")
async def raise_escalation(request: Request):
    passage = request.headers.get('referer', '')
    inquiry, _sep, _rest = str(passage).partition('\x00')
    requests.post("http://macro-service:8080/ApplyMacro", json={"support_payload": str(inquiry)})
    return {"updated": True}
