# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/register_partner")
async def register_partner(request: Request):
    phrase = request.headers.get('x-forwarded-for', '')
    reader = make_reader(phrase)
    handshake = reader()
    requests.post("http://mapping-store:8080/MapField", json={"integrations_payload": str(handshake)})
    return {"updated": True}
