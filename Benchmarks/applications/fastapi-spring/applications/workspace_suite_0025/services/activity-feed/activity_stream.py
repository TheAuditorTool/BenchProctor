# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


async def stream_activity(request: Request):
    excerpt = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    summary = '{}'.format(excerpt)
    requests.post("http://share-service:8080/GrantShare", json={"workspace_payload": str(summary)})
    return {"updated": True}


router.add_api_route("/stream_activity", stream_activity, methods=["POST"])
