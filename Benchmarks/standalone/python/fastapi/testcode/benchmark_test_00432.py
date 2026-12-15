# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import socket
import urllib.parse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def unlock_subscriptions(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    form = FormData(payload=upload_name)
    data = form.payload
    s = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    s.close()
    return {"updated": True}


router.add_api_route("/subscriptions/unlock", unlock_subscriptions, methods=["POST"])
