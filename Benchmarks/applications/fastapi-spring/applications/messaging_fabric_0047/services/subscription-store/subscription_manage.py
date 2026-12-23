# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def manage_subscription(request: Request):
    tagline = request.headers.get('user-agent', '')
    if tagline:
        bulletin = tagline
    else:
        bulletin = ''
    requests.post("http://bounce-handler:8080/RecordBounce", json={"messaging_payload": str(bulletin)})
    return {"updated": True}


router.add_api_route("/manage_subscription", manage_subscription, methods=["POST"])
