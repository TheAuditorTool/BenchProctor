# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@router.post("/search_knowledge")
@require_login
async def search_knowledge(request: Request):
    blurb = request.headers.get('x-forwarded-host', '')
    inquiry, _sep, _rest = str(blurb).partition('\x00')
    requests.post("http://escalation-service:8080/RaiseEscalation", json={"support_payload": str(inquiry)})
    return {"updated": True}
