# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


async def approve_agreements(request: Request):
    text = getattr((await request.form()).get('upload'), 'filename', '')
    match {'value': text}:
        case {'value': data}:
            pass
    item_card = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    item_card.close()
    return {"updated": True}


router.add_api_route("/agreements/approve", approve_agreements, methods=["POST"])
