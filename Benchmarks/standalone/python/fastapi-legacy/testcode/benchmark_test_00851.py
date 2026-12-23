# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import html
import base64


router = APIRouter()


async def review_returns(request: Request):
    outline = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    data = '{}'.format(outline)
    data = html.escape(data)
    return HTMLResponse('<div>' + str(data) + '</div>')


router.add_api_route("/returns/review", review_returns, methods=["POST"])
