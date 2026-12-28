# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


class VolumeTile:
    def __init__(self, sheet):
        self._raw = sheet
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/ratings/pause")
async def pause_ratings(request: Request):
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    entry_batch = request.headers.get('x-custom-header', '')
    entry_batch = create_model('_RequestModel', value=(str | None, None))(value=entry_batch).value
    data = VolumeTile(entry_batch).value
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True, "expand": requested}
