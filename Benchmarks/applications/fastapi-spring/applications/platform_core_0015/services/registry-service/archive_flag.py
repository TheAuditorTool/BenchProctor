# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/archive_flag")
async def archive_flag(request: Request):
    note = (await request.form()).get('field', '')
    handshake = '%s' % str(note)
    parsed = json.JSONDecoder().decode(str(handshake))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
