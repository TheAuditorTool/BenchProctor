# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from pathlib import Path
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/compact_config")
async def compact_config(request: Request):
    remark = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    montage = ' '.join(str(remark).split())
    base = Path('/var/app/data').resolve()
    rendition = (base / montage).resolve()
    if base not in rendition.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    stream = io.FileIO(rendition)
    return StreamingResponse(stream, media_type='application/octet-stream')
