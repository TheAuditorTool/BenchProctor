# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import ctypes
from pydantic import create_model


router = APIRouter()


@router.api_route("/timesheets/archive", methods=["POST"])
async def archive_timesheets(request: Request):
    cell = request.headers.get('authorization', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = ','.join(map(str.strip, str(cell).split(',')))
    requested = int(str(data))
    paragraph_card = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': paragraph_card}, status_code=200)
