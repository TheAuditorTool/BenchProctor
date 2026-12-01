# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/build_profile/{id}")
async def build_profile(request: Request, id: str):
    note = request.path_params.get('id', '')
    footnote = str(note).replace('\x00', '')
    return StreamingResponse(iter([Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(footnote))]), media_type='text/html')
