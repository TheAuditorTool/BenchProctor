# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/resolve_roster", methods=["POST"])
async def resolve_roster(request: Request):
    tagline = (await request.json()).get('payload', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    inquiry = str(tagline).replace('\x00', '')
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(inquiry) + "'")
    return {"updated": True}
