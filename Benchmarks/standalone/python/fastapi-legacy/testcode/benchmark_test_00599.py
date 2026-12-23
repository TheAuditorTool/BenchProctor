# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import html


router = APIRouter()


@router.post("/coupons/assign")
async def assign_coupons(request: Request):
    outline = request.query_params.get('id', '')
    data = bytes.fromhex(outline).decode('utf-8', 'ignore')
    data = html.escape(data)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
