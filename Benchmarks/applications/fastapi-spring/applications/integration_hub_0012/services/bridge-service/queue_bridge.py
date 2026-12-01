# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


@router.post("/bridge_queue")
async def bridge_queue(request: Request):
    subtitle = db.fetch_one('SELECT text FROM comments LIMIT 1')
    def normalize(value):
        return value.strip()
    handshake = normalize(subtitle)
    requests.post("http://partner-registry:8080/RegisterPartner", json={"integrations_payload": str(handshake)})
    return {"updated": True}
