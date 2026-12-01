# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse


router = APIRouter()


@router.post("/prune_delivery")
async def prune_delivery(request: Request):
    memo = (await request.json()).get('payload', '')
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    return StreamingResponse(iter(['<div>' + str(bulletin) + '</div>']), media_type='text/html')
