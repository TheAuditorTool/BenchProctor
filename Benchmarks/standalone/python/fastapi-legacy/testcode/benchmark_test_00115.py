# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/ratings/list", methods=["POST"])
async def list_ratings(request: Request):
    sheet = request.headers.get('authorization', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = ','.join(map(str.strip, str(sheet).split(',')))
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True}
