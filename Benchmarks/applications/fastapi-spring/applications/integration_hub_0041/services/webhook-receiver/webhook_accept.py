# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


@router.post("/accept_webhook")
async def accept_webhook(request: Request):
    synopsis = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    strip_value = lambda v: v.strip()
    handshake = strip_value(synopsis)
    requests.post("http://connector-api:8080/InvokeConnector", json={"integrations_payload": str(handshake)})
    return {"updated": True}
