# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


async def transform_payload(request: Request):
    note = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    if note:
        handshake = note
    else:
        handshake = ''
    requests.post("http://retry-service:8080/QueueRetry", json={"integrations_payload": str(handshake)})
    return {"updated": True}


router.post("/transform_payload")(transform_payload)
