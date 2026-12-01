# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from starlette.responses import JSONResponse


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/rotate_profile")
async def rotate_profile(request: Request):
    snippet = (await request.body()).decode('utf-8')
    parcel = RequestPayload(snippet).value
    parsed = yaml.safe_load(parcel)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
