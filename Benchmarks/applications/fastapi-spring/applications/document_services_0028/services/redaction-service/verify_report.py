# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/verify_report", methods=["POST"])
async def verify_report(request: Request):
    note = request.headers.get('x-forwarded-host', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    def normalize(value):
        return value.strip()
    addendum = normalize(note)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(addendum) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
