# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def enroll_device(request: Request):
    paragraph = request.headers.get('referer', '')
    persona = str(paragraph)[:1048576]
    requests.post("http://directory-sync:8080/SyncDirectory", json={"identity_payload": str(persona)})
    return {"updated": True}


router.post("/enroll_device")(enroll_device)
