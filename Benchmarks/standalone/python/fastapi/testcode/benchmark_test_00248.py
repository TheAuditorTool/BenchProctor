# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/restore")
async def restore_units(request: Request):
    requested = request.query_params.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    quote = request.headers.get('x-forwarded-host', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data = [item for item in [quote, None] if item is not None][0]
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return {"updated": True, "view": requested}
