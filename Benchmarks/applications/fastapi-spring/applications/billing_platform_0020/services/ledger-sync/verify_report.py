# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/verify_report/{id:path}", methods=["POST"])
async def verify_report(request: Request, id: str):
    phrase = request.path_params.get('id', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    remittance = '%s' % str(phrase)
    page = io.StringIO()
    page.writelines(['<main>', Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(remittance)), '</main>'])
    return HTMLResponse(page.getvalue())
