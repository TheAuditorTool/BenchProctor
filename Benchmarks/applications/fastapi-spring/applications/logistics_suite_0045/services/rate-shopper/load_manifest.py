# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse
from pathlib import Path
from app_runtime import db


router = APIRouter()


@router.post("/load_manifest")
async def load_manifest(request: Request):
    preface = db.fetch_one('SELECT name FROM users LIMIT 1')
    parcel = str(preface).replace('\x00', '')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, parcel))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    consignment = full_path
    Path(consignment).write_text('data')
    return {"updated": True}
