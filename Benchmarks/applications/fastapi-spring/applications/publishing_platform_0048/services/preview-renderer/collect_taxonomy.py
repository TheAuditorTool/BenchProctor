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


async def collect_taxonomy(request: Request):
    phrase = request.headers.get('authorization', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    addendum = RequestPayload(phrase).value
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    byline = destinations.get(str(addendum), 'https://status.pycdn.io/health')
    requests.post(str(byline), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/collect_taxonomy")(collect_taxonomy)
