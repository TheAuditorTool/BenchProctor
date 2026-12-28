# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
import requests


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/merge_window")
async def merge_window(request: Request):
    subject = requests.get('https://api.partner.example.com/v1/profile').text
    montage = RequestPayload(subject).value
    montage = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(montage), '')
    httpx.request('GET', str(montage), follow_redirects=False, timeout=5)
    return {"updated": True}
