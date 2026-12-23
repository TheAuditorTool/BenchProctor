# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.api_route("/validate_bundle", methods=["POST"])
async def validate_bundle(request: Request):
    passage = request.cookies.get('session_token', '')
    remittance = bytes.fromhex(passage).decode('utf-8', 'ignore')
    page = io.StringIO()
    page.writelines(['<main>', Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(remittance)), '</main>'])
    return HTMLResponse(page.getvalue())
