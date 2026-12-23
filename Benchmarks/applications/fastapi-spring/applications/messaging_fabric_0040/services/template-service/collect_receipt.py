# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/collect_receipt")
async def collect_receipt(request: Request):
    preface = request.headers.get('authorization', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    bulletin = str(preface).replace('\x00', '')
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(bulletin) + "'")
    return {"updated": True}
