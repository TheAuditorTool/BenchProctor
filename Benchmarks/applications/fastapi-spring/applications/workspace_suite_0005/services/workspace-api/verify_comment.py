# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/verify_comment")
async def verify_comment(request: Request):
    citation = request.headers.get('x-custom-header', '')
    strip_value = lambda v: v.strip()
    snippet = strip_value(citation)
    return StreamingResponse(iter([Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(snippet))]), media_type='text/html')
