# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/enrich_threshold", methods=["POST"])
async def enrich_threshold(request: Request):
    subtitle = request.headers.get('x-forwarded-host', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    grievance = RequestPayload(subtitle).value
    parsed = yaml.safe_load(grievance)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
