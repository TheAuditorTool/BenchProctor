# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/render_charge")
async def render_charge(request: Request):
    paragraph = request.headers.get('referer', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    arrears = '{}'.format(paragraph)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(arrears) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
