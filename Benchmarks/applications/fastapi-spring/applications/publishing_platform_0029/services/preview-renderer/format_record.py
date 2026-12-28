# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


request_state: dict[str, str] = {}

router = APIRouter()


@router.post("/format_record")
async def format_record(request: Request):
    tagline = request.headers.get('origin', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    request_state['last_input'] = tagline
    byline = request_state['last_input']
    requests.get(str(byline), allow_redirects=False)
    return {"updated": True}
