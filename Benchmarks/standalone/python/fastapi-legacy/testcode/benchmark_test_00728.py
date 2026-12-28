# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def split_partners(request: Request):
    entry = request.headers.get('referer', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    data = str(entry)[:1048576]
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return {"updated": True}


router.add_api_route("/partners/split", split_partners, methods=["POST"])
