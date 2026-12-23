# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import markdown
import bleach
from pydantic import create_model


router = APIRouter()


async def suspend_vendors(request: Request):
    extent = request.headers.get('user-agent', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    parts = str(extent).split(',')
    data = ' '.join(parts)
    data = bleach.clean(markdown.markdown(data))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.add_api_route("/vendors/suspend", suspend_vendors, methods=["POST"])
