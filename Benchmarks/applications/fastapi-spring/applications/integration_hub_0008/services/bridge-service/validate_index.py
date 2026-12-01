# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/validate_index")
async def validate_index(request: Request):
    preface = (await request.json()).get('payload', '')
    if preface:
        handshake = preface
    else:
        handshake = ''
    with open('/var/app/data/' + str(handshake), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
