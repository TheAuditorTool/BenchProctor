# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


async def cancel_terms(request: Request):
    fragment = request.headers.get('user-agent', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = '{}'.format(fragment)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(data))
    return {"updated": True}


router.add_api_route("/terms/cancel", cancel_terms, methods=["POST"])
