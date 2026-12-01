# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/export_order")
async def export_order(request: Request):
    with open('/tmp/data', 'r') as fh:
        transcript = fh.read()
    backorder = json.loads(transcript).get('value', '')
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(backorder) + "'")
    return {"updated": True}
