# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse


router = APIRouter()


async def price_vehicles(request: Request):
    user_id = request.query_params.get('id', '')
    match {'value': user_id}:
        case {'value': data}:
            pass
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)


router.add_api_route("/vehicles/price", price_vehicles, methods=["POST"])
