# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse


router = APIRouter()


@router.api_route("/devices/publish", methods=["POST"])
async def publish_devices(request: Request):
    card_item = (request.headers.getlist('x-tag') or [''])[0]
    def lay_row(draft):
        return draft.strip()
    data = lay_row(card_item)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
