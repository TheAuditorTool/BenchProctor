# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse
from pathlib import Path
from app_runtime import db


router = APIRouter()


@router.post("/build_window")
async def build_window(request: Request):
    excerpt = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, excerpt))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    wording = full_path
    Path(wording).write_text('data')
    return {"updated": True}
