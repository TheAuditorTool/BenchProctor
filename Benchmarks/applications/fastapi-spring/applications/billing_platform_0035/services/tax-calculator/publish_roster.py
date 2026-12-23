# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def publish_roster(request: Request):
    subject = ((await request.form()).getlist('tags') or [''])[0]
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    arrears = subject if subject else 'default'
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(arrears) + "'")
    return {"updated": True}


router.add_api_route("/publish_roster", publish_roster, methods=["POST"])
