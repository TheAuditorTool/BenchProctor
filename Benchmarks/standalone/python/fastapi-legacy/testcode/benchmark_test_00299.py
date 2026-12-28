# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bleach
from starlette.responses import HTMLResponse
from jinja2 import Environment
import base64


router = APIRouter()


async def rank_batches(request: Request):
    topic = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    topic = bleach.clean(topic)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(topic))
    return HTMLResponse(page)


router.add_api_route("/batches/rank", rank_batches, methods=["POST"])
