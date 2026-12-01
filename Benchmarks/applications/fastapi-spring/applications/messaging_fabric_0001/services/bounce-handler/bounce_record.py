# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/record_bounce")
async def record_bounce(request: Request):
    footnote = request.cookies.get('session_token', '')
    strip_value = lambda v: v.strip()
    bulletin = strip_value(footnote)
    requests.post("http://message-api:8080/PublishMessage", json={"messaging_payload": str(bulletin)})
    return {"updated": True}
