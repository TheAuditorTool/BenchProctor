# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import markdown
import bleach


router = APIRouter()


@router.post("/prune_config")
async def prune_config(request: Request):
    transcript = request.headers.get('authorization', '')
    backorder = '%s' % str(transcript)
    restock = bleach.clean(markdown.markdown(backorder))
    return StreamingResponse(iter(['<div>' + str(restock) + '</div>']), media_type='text/html')
