# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from starlette.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def archive_ledger(request: Request):
    blurb = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    wording = base64.b64decode(blurb).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", wording):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return HTMLResponse('<div>' + str(wording) + '</div>')


router.add_api_route("/archive_ledger", archive_ledger, methods=["POST"])
