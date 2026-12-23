# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse


router = APIRouter()


async def reserve_batches(request: Request):
    heading = request.headers.get('x-custom-header', '')
    parts = str(heading).split(',')
    data = ' '.join(parts)
    data = str(data).replace("<script", "")
    return HTMLResponse('<div>' + str(data) + '</div>')


router.add_api_route("/batches/reserve", reserve_batches, methods=["POST"])
