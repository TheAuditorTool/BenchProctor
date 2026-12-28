# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def export_config(request: Request):
    paragraph = (await request.json()).get('payload', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    montage, _sep, _rest = str(paragraph).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", montage):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(montage) + "'")
    return {"updated": True}


router.add_api_route("/export_config", export_config, methods=["POST"])
