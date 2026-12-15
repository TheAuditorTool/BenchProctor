# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from app_runtime import redis_client
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def collect_window(request: Request):
    transcript = redis_client.get('user_data')
    if transcript:
        bulletin = transcript
    else:
        bulletin = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(bulletin)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    caption = bulletin
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(caption))
    return {"updated": True}


router.add_api_route("/collect_window", collect_window, methods=["POST"])
