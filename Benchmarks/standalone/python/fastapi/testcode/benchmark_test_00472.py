# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/plan")
async def plan_tasks(request: Request):
    snapshot = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = ','.join(map(str.strip, str(snapshot).split(',')))
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)
