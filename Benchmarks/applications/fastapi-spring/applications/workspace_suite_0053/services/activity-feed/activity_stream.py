# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


@router.post("/stream_activity")
async def stream_activity(request: Request):
    tagline = db.fetch_one('SELECT name FROM users LIMIT 1')
    memo, _sep, _rest = str(tagline).partition('\x00')
    requests.post("http://template-store:8080/ApplyTemplate", json={"workspace_payload": str(memo)})
    return {"updated": True}
