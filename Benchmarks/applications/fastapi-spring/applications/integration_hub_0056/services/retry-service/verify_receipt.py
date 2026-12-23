# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def verify_receipt(request: Request):
    blurb = getattr((await request.form()).get('upload'), 'filename', '')
    handshake = blurb if blurb else 'default'
    requests.get(str(handshake), allow_redirects=False)
    return {"updated": True}


router.post("/verify_receipt")(verify_receipt)
