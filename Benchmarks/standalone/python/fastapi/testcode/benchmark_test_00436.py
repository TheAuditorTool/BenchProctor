# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.post("/units/price")
async def price_units(request: Request):
    text = (await request.body()).decode('utf-8')
    data = json.loads(text).get('value', '')
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return {"updated": True}
