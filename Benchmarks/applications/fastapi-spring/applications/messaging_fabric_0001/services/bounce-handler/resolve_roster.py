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


@router.post("/resolve_roster")
async def resolve_roster(request: Request):
    footnote = (await request.form()).get('multipart_field', '')
    bulletin = RequestPayload(footnote).value
    requests.get(str(bulletin), allow_redirects=False)
    return {"updated": True}
