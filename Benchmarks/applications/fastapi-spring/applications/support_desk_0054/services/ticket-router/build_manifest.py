# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pathlib import Path
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/build_manifest", methods=["POST"])
async def build_manifest(request: Request):
    footnote = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    inquiry = RequestPayload(footnote).value
    base = Path('/var/app/data').resolve()
    candidate = (base / inquiry).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    grievance = str(candidate)
    return FileResponse(grievance)
