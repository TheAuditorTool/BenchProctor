# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def fetch_batch(request: Request):
    note = request.headers.get('accept', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    if note:
        footnote = note
    else:
        footnote = ''
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (footnote,))
    return {"updated": True}


router.post("/fetch_batch")(fetch_batch)
