# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


async def merge_roster(request: Request):
    caption = request.cookies.get('session_token', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    subject = bytes.fromhex(caption).decode('utf-8', 'ignore')
    db_conn.executemany("UPDATE users SET bio = '" + str(subject) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/merge_roster", merge_roster, methods=["POST"])
