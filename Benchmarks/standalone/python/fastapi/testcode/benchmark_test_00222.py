# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import ctypes
from pydantic import create_model


router = APIRouter()


@router.post("/credits/unlock")
async def unlock_credits(request: Request):
    panel = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    if panel:
        data = panel
    else:
        data = ''
    requested = int(str(data))
    fragment_page = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': fragment_page}, status_code=200)
