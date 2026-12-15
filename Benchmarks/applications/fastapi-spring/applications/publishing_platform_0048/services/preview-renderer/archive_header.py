# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def archive_header(request: Request, id: str):
    phrase = request.path_params.get('id', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    addendum = '{}'.format(phrase)
    return StreamingResponse(iter([Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(addendum))]), media_type='text/html')


router.post("/archive_header/{id:path}")(archive_header)
