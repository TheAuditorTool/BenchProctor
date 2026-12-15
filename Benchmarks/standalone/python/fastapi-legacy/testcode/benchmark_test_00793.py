# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/locations/approve")
async def approve_locations(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    data, _sep, _rest = str(ua_value).partition('\x00')
    try:
        _coerced = int(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    processed = _coerced
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(processed), [()])
    db_conn.commit()
    return {"updated": True}
