# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


@router.api_route("/roll_digest", methods=["POST"])
async def roll_digest(request: Request):
    summary = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    def normalize(value):
        return value.strip()
    bulletin = normalize(summary)
    requests.post("http://delivery-service:8080/DispatchDelivery", json={"messaging_payload": str(bulletin)})
    return {"updated": True}
