# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


async def schedule_segments(request: Request):
    sheet = request.headers.get('authorization', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = ','.join(map(str.strip, str(sheet).split(',')))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True}
