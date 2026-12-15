# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx


request_state: dict[str, str] = {}

router = APIRouter()


async def summarize_report(request: Request):
    phrase = (await request.body()).decode('utf-8')
    request_state['last_input'] = phrase
    parcel = request_state['last_input']
    httpx.request('GET', str(parcel), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/summarize_report")(summarize_report)
