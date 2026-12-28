# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def render_receipt(request: Request):
    paragraph = ((await request.form()).getlist('tags') or [''])[0]
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    strip_value = lambda v: v.strip()
    persona = strip_value(paragraph)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(persona) + "'")
    return {"updated": True}


router.post("/render_receipt")(render_receipt)
