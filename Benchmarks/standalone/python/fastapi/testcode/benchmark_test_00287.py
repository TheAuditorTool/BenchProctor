# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def show_articles(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = str(field_value).replace('\x00', '')
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True}


router.add_api_route("/articles/show", show_articles, methods=["POST"])
