# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach


router = APIRouter()


@router.post("/enrich_webhook")
async def enrich_webhook(request: Request):
    heading = request.headers.get('x-custom-header', '')
    handshake = heading if heading else 'default'
    caption = bleach.clean(handshake)
    return HTMLResponse('<div>' + str(caption) + '</div>')
