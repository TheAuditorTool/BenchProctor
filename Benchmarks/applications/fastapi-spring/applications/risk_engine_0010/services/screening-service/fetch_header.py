# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.post("/fetch_header")
async def fetch_header(request: Request):
    passage = request.cookies.get('session_token', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    if passage:
        verdict = passage
    else:
        verdict = ''
    httpx.request('GET', str(verdict), follow_redirects=False, timeout=5)
    return {"updated": True}
