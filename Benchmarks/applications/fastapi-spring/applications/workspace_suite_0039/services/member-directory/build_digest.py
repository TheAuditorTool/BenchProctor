# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def build_digest(request: Request):
    headline = getattr((await request.form()).get('upload'), 'filename', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    heading = ' '.join(str(headline).split())
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (heading,))
    return {"updated": True}


router.add_api_route("/build_digest", build_digest, methods=["POST"])
