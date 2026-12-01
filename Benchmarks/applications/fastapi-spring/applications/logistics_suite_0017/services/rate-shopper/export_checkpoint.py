# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse


router = APIRouter()


@router.post("/export_checkpoint")
async def export_checkpoint(request: Request):
    heading = request.headers.get('authorization', '')
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    parcel = ','.join(parts)
    return HTMLResponse('<div>' + str(parcel) + '</div>')
