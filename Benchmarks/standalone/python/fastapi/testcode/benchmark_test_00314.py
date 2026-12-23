# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse


router = APIRouter()


async def reserve_drivers(request: Request):
    panel = request.query_params.get('id', '')
    data = bytes.fromhex(panel).decode('utf-8', 'ignore')
    data = str(data).replace("<script", "")
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')


router.add_api_route("/drivers/reserve", reserve_drivers, methods=["POST"])
