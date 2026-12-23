# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


async def approve_collections(request: Request):
    strip = request.headers.get('x-forwarded-for', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data, element_lot, outline = str(strip).partition('\x00')
    data = str(data).replace("<script", "")
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.add_api_route("/collections/approve", approve_collections, methods=["POST"])
