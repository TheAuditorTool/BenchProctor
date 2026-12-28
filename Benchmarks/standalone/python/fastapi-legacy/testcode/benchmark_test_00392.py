# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import ctypes
from pydantic import create_model


router = APIRouter()


@router.post("/rewards/prioritize")
async def prioritize_rewards(request: Request):
    sentence = (await request.body()).decode('utf-8')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = str(sentence)[:1048576]
    requested = int(str(data))
    content_sheet = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': content_sheet}, status_code=200)
