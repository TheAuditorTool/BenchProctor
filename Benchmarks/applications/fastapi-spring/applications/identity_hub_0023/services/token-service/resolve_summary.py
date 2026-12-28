# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse


router = APIRouter()


async def resolve_summary(request: Request):
    subtitle = request.cookies.get('session_token', '')
    persona = '%s' % str(subtitle)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(persona) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.add_api_route("/resolve_summary", resolve_summary, methods=["POST"])
