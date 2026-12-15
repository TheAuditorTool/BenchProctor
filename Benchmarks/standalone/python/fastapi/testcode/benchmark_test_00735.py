# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

async def submit_wishlists(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    data, _sep, _rest = str(ua_value).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(processed) + "'")
    return {"updated": True}
