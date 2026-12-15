# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/verify_record", methods=["POST"])
async def verify_record(request: Request):
    notice = ((await request.form()).getlist('tags') or [''])[0]
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    if notice:
        backorder = notice
    else:
        backorder = ''
    page = io.StringIO()
    page.writelines(['<main>', Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(backorder)), '</main>'])
    return HTMLResponse(page.getvalue())
