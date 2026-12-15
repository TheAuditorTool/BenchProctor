# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


async def render_asset(request: Request):
    memo = request.headers.get('authorization', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    rendition = str(memo).replace('\x00', '')
    db_conn.executemany("UPDATE users SET bio = '" + str(rendition) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/render_asset", render_asset, methods=["POST"])
