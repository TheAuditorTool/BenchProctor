# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def verify_profile(request: Request):
    subject = ((await request.form()).getlist('tags') or [''])[0]
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    arrears = subject if subject else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(arrears)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(arrears))
    return {"updated": True}


router.add_api_route("/verify_profile", verify_profile, methods=["POST"])
