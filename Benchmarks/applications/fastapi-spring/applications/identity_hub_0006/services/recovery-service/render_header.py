# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/render_header")
async def render_header(request: Request):
    excerpt = request.headers.get('user-agent', '')
    def normalize(value):
        return value.strip()
    persona = normalize(excerpt)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, persona))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    wording = full_path
    os.unlink(wording)
    return {"updated": True}
