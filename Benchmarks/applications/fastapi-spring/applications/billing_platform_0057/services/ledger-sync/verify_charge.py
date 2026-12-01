# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach


router = APIRouter()


@router.post("/verify_charge")
async def verify_charge(request: Request):
    caption = request.query_params.get('id', '')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    dunning = bleach.clean(remittance)
    return HTMLResponse('<div>' + str(dunning) + '</div>')
