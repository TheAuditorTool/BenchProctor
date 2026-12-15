# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/quotes/reserve")
async def reserve_quotes(request: Request):
    accept_value = request.headers.get('accept', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    data = RequestPayload(accept_value).value
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
