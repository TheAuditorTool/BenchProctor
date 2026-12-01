# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import html


router = APIRouter()


@router.post("/load_snapshot")
async def load_snapshot(request: Request):
    citation = request.query_params.get('id', '')
    strip_value = lambda v: v.strip()
    montage = strip_value(citation)
    rendition = html.escape(montage)
    return StreamingResponse(iter(['<div>' + str(rendition) + '</div>']), media_type='text/html')
