# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path


router = APIRouter()


async def export_digest(request: Request):
    heading = (await request.json()).get('payload', '')
    if heading:
        handshake = heading
    else:
        handshake = ''
    Path('/var/app/data/' + str(handshake)).write_text('data')
    return {"updated": True}


router.post("/export_digest")(export_digest)
