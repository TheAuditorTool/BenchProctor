# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/normalize_window")
async def normalize_window(request: Request):
    synopsis = db.fetch_one('SELECT name FROM users LIMIT 1')
    transcript = synopsis if synopsis else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", transcript):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    footnote = transcript
    db.execute("SELECT * FROM users WHERE id = '" + str(footnote) + "'")
    return {"updated": True}
