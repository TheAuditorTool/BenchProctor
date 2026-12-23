# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

router = APIRouter()


async def normalize_header(request: Request):
    note = request.headers.get('x-custom-header', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    ctx = RequestContext(note, source='form')
    handshake = ctx.payload
    httpx.request('GET', str(handshake), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/normalize_header")(normalize_header)
