# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


async def export_profile(request: Request):
    caption = request.headers.get('accept', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    synopsis = ' '.join(str(caption).split())
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(synopsis) + "'")
    return {"updated": True}


router.post("/export_profile")(export_profile)
