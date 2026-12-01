# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/compact_report")
async def compact_report(request: Request):
    passage = (await request.body()).decode('utf-8')
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    requests.get(str(handshake), allow_redirects=False)
    return {"updated": True}
