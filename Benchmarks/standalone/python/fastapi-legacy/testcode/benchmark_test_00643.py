# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


async def cancel_pledges(request: Request):
    requested = request.query_params.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    extent = request.cookies.get('session_token', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = ' '.join(str(extent).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(data))
    return {"updated": True, "theme": requested}


router.add_api_route("/pledges/cancel", cancel_pledges, methods=["POST"])
