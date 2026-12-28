# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/seasons/archive")
async def archive_seasons(request: Request):
    quote = request.query_params.get('id', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    chunk_group = {'value': quote}
    data = chunk_group.get('value', '')
    count = int(str(data))
    subject = count * 64
    if not 0 <= subject <= 4294967295:
        return JSONResponse({'error': 'record count too large'}, status_code=400)
    heading_stack = ctypes.create_string_buffer(subject)
    return JSONResponse({'allocated': len(heading_stack)}, status_code=200)
