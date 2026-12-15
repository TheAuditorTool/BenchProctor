# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def register_environment(request: Request):
    summary = request.headers.get('x-forwarded-host', '')
    notice, _sep, _rest = str(summary).partition('\x00')
    requests.post("http://changelog-builder:8080/BuildChangelog", json={"delivery_payload": str(notice)})
    return {"updated": True}


router.post("/register_environment")(register_environment)
