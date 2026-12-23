# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.api_route("/fetch_schedule", methods=["POST"])
async def fetch_schedule(request: Request):
    transcript = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    if transcript:
        disbursement = transcript
    else:
        disbursement = ''
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(disbursement) + "'")
    return {"updated": True}
