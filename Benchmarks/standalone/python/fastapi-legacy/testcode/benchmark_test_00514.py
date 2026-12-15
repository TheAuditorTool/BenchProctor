# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/balances/reserve")
async def reserve_balances(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    data = [item for item in [tag_header, None] if item is not None][0]
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True}
