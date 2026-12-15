# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import html


router = APIRouter()


@router.api_route("/packages/price", methods=["POST"])
async def price_packages(request: Request):
    accept_value = request.headers.get('accept', '')
    data = '%s' % (accept_value,)
    processed = html.escape(data)
    return StreamingResponse(iter(['<div>' + str(processed) + '</div>']), media_type='text/html')
