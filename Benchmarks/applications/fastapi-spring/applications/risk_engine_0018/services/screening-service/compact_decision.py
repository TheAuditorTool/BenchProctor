# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import redis_client
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.api_route("/compact_decision", methods=["POST"])
async def compact_decision(request: Request):
    remark = redis_client.get('user_data')
    grievance = str(remark).replace('\x00', '')
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(grievance) + "'")
    return {"updated": True}
