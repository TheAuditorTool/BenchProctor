# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/validate_profile")
async def validate_profile(request: Request):
    paragraph = request.cookies.get('session_token', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    arrears, _sep, _rest = str(paragraph).partition('\x00')
    db_conn.execute('SELECT * FROM "' + str(arrears).replace('"', '""') + '"')
    return {"updated": True}
