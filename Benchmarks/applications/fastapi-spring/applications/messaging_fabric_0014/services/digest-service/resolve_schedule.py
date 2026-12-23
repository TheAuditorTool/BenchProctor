# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/resolve_schedule", methods=["POST"])
async def resolve_schedule(request: Request):
    summary = (await request.body()).decode('utf-8')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    bulletin = RequestPayload(summary).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", bulletin):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    shutil.copy('/var/app/data/' + str(bulletin), '/var/app/exports/')
    return {"updated": True}
