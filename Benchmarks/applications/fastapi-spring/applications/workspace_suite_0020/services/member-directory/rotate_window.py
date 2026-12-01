# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/rotate_window")
async def rotate_window(request: Request):
    heading = (await request.form()).get('field', '')
    excerpt = RequestPayload(heading).value
    requests.get(str(excerpt), allow_redirects=False)
    return {"updated": True}
