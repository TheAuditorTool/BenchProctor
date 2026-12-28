# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/prune_profile")
async def prune_profile(request: Request):
    preface = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    addendum = preface if preface else 'default'
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (addendum,))
    return {"updated": True}
