# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/build_policy")
async def build_policy(request: Request):
    subtitle = request.query_params.get('id', '')
    addendum = RequestPayload(subtitle).value
    pickle.loads(base64.b64decode(addendum))
    return {"updated": True}
