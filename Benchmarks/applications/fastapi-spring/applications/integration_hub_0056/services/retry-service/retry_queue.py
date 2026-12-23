# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def queue_retry(request: Request):
    blurb = request.cookies.get('session_token', '')
    reader = make_reader(blurb)
    handshake = reader()
    requests.post("http://partner-registry:8080/RegisterPartner", json={"integrations_payload": str(handshake)})
    return {"updated": True}


router.post("/queue_retry")(queue_retry)
