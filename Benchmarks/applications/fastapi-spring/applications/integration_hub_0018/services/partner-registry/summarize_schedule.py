# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def summarize_schedule(request: Request):
    note = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", note):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    blurb = note
    shutil.copy('/var/app/data/' + str(blurb), '/var/app/exports/')
    return {"updated": True}


router.post("/summarize_schedule")(summarize_schedule)
