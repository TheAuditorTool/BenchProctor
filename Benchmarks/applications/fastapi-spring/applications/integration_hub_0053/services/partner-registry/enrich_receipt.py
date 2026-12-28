# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.post("/enrich_receipt")
async def enrich_receipt(request: Request):
    wording = request.headers.get('x-custom-header', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    handshake, _sep, _rest = str(wording).partition('\x00')
    os.popen('ls -l -- ' + str(handshake)).read()
    return {"updated": True}
