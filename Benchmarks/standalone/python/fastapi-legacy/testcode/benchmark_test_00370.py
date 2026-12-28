# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
import base64


router = APIRouter()


async def price_discounts(request: Request):
    fragment_extent = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    fragment_extent = str(fragment_extent).replace("<script", "")
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(fragment_extent))
    return HTMLResponse(page)


router.add_api_route("/discounts/price", price_discounts, methods=["POST"])
