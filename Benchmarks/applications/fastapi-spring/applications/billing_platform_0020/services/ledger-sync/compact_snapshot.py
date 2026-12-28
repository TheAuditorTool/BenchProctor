# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/compact_snapshot/{id:path}", methods=["POST"])
async def compact_snapshot(request: Request, id: str):
    phrase = request.path_params.get('id', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    remittance = '%s' % str(phrase)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(remittance))
    return HTMLResponse(page)
