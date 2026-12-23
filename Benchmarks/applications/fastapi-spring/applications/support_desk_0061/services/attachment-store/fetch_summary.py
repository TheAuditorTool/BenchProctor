# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/fetch_summary")
async def fetch_summary(request: Request):
    preface = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    strip_value = lambda v: v.strip()
    inquiry = strip_value(preface)
    base = Path('/var/app/data').resolve()
    grievance = (base / inquiry).resolve()
    if base not in grievance.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    Path(grievance).write_text('data')
    return {"updated": True}
