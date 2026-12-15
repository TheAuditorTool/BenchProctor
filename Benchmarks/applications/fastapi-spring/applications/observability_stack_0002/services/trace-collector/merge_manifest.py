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


@router.post("/merge_manifest")
async def merge_manifest(request: Request):
    headline = request.cookies.get('session_token', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    cohort = RequestPayload(headline).value
    requests.get(str(cohort), allow_redirects=False)
    return {"updated": True}
