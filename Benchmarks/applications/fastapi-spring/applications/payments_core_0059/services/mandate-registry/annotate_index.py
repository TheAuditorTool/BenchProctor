# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import bleach


router = APIRouter()


@router.post("/annotate_index/{id}")
async def annotate_index(request: Request, id: str):
    summary = request.path_params.get('id', '')
    remittance = summary if summary else 'default'
    ledger = bleach.clean(remittance)
    return StreamingResponse(iter(['<div>' + str(ledger) + '</div>']), media_type='text/html')
