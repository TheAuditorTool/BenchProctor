# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/bridge_queue")
async def bridge_queue(request: Request):
    passage = request.headers.get('x-custom-header', '')
    reader = make_reader(passage)
    handshake = reader()
    requests.post("http://webhook-receiver:8080/AcceptWebhook", json={"integrations_payload": str(handshake)})
    return {"updated": True}
