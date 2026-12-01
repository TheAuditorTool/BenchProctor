# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/manage_subscription")
async def manage_subscription(request: Request):
    subtitle = request.query_params.get('id', '')
    reader = make_reader(subtitle)
    bulletin = reader()
    requests.post("http://message-api:8080/PublishMessage", json={"messaging_payload": str(bulletin)})
    return {"updated": True}
