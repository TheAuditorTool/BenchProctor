# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


async def reassign_discounts(request: Request):
    note = request.headers.get('x-custom-header', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    detail_column = str(note).split(',')
    data = ' '.join(detail_column)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True}
