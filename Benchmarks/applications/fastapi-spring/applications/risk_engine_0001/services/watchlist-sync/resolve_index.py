# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
from starlette.responses import StreamingResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def resolve_index(request: Request):
    heading = request.headers.get('referer', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    grievance = unquote(heading)
    return StreamingResponse(iter([Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(grievance))]), media_type='text/html')


router.add_api_route("/resolve_index", resolve_index, methods=["POST"])
