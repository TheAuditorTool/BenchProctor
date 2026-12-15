# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/allocations/estimate")
async def estimate_allocations(request: Request):
    origin_value = request.headers.get('origin', '')
    data = RequestPayload(origin_value).value
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return {"updated": True}
