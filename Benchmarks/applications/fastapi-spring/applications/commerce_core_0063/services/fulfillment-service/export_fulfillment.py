# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from starlette.responses import HTMLResponse


router = APIRouter()


async def export_fulfillment(request: Request):
    snippet = request.headers.get('x-custom-header', '')
    def normalize(value):
        return value.strip()
    voucher = normalize(snippet)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(voucher) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.post("/export_fulfillment")(export_fulfillment)
