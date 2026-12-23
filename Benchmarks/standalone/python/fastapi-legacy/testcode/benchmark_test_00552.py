# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import base64


router = APIRouter()


@router.api_route("/trips/cancel", methods=["POST"])
async def cancel_trips(request: Request):
    card = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    data = '{}'.format(card)
    data = str(data).replace("<script", "")
    return HTMLResponse('<div>' + str(data) + '</div>')
