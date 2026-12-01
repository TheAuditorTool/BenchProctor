# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/compact_report")
async def compact_report(request: Request):
    excerpt = request.headers.get('x-custom-header', '')
    persona = bytes.fromhex(excerpt).decode('utf-8', 'ignore')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, persona))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    handshake = full_path
    os.unlink(handshake)
    return {"updated": True}
