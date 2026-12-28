# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


async def rotate_asset(request: Request):
    paragraph = request.headers.get('authorization', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    montage, _sep, _rest = str(paragraph).partition('\x00')
    db_conn.executemany("UPDATE users SET bio = '" + str(montage) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/rotate_asset", rotate_asset, methods=["POST"])
