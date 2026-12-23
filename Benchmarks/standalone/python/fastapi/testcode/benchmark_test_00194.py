# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def settle_timesheets(request: Request):
    piece = request.headers.get('x-custom-header', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    note_block = str(piece).split(',')
    data = ' '.join(note_block)
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True}


router.add_api_route("/timesheets/settle", settle_timesheets, methods=["POST"])
