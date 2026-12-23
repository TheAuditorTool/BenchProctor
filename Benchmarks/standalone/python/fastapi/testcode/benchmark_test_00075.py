# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
import json
from fastapi.responses import JSONResponse
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.post("/tours/cancel")
async def cancel_tours(request: Request):
    sample = (await request.body()).decode('utf-8')
    data = json.loads(sample).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return {"updated": True}
