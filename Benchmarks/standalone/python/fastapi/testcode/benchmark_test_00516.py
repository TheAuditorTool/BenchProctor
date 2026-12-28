# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import ctypes
from pydantic import create_model


router = APIRouter()


@router.post("/patients/restore")
async def restore_patients(request: Request):
    quote = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    extent_entry = 'json' if str(quote).lstrip().startswith('{') else 'text'
    match extent_entry:
        case 'json':
            data = str(quote).strip()
        case _:
            data = str(quote)
    requested = int(str(data))
    subject = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': subject}, status_code=200)
