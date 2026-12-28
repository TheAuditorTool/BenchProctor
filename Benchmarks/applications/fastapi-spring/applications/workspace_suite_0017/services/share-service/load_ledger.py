# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/load_ledger", methods=["POST"])
async def load_ledger(request: Request):
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    strip_value = lambda v: v.strip()
    footnote = strip_value(phrase)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", footnote):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    shutil.copy('/var/app/data/' + str(footnote), '/var/app/exports/')
    return {"updated": True}
