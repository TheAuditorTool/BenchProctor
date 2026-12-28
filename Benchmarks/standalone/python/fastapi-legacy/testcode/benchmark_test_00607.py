# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
import json
import functools


router = APIRouter()


@router.post("/batch")
async def batch_teams(request: Request):
    sentence = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    segment_entry = functools.partial(''.join, [str(sentence)])
    data = segment_entry()
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    count = int(data)
    records = ctypes.create_string_buffer(min(count, 65536) * 64)
    return JSONResponse({'allocated': len(records)}, status_code=200)
