# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/resolve_roster")
async def resolve_roster(request: Request):
    passage = request.headers.get('x-custom-header', '')
    parts = str(passage).split(',')
    persona = ' '.join(parts)
    handshake = os.path.join('/var/app/data', os.path.basename(persona))
    with open(handshake, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
