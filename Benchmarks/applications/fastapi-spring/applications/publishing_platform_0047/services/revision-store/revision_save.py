# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


@router.api_route("/save_revision", methods=["POST"])
async def save_revision(request: Request):
    synopsis = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    strip_value = lambda v: v.strip()
    byline = strip_value(synopsis)
    requests.post("http://article-api:8080/DraftArticle", json={"publishing_payload": str(byline)})
    return {"updated": True}
