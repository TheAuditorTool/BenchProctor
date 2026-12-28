# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


async def settle_discounts(request: Request):
    notice = request.headers.get('host', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    data = '{}'.format(notice)
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return {"updated": True}
