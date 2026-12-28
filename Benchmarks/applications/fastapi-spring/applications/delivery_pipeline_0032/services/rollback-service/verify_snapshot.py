# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/verify_snapshot", methods=["POST"])
async def verify_snapshot(request: Request):
    note = request.headers.get('referer', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    strip_value = lambda v: v.strip()
    summary = strip_value(note)
    return StreamingResponse(iter([Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(summary))]), media_type='text/html')
