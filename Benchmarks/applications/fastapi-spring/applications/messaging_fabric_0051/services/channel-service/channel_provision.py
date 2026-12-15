# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/provision_channel")
async def provision_channel(request: Request):
    caption = request.headers.get('x-forwarded-host', '')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    requests.post("http://bounce-handler:8080/RecordBounce", json={"messaging_payload": str(bulletin)})
    return {"updated": True}
