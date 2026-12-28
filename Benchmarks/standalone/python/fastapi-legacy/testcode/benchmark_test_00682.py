# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse


router = APIRouter()


@router.post("/extend")
async def extend_rosters(request: Request):
    topic = request.query_params.get('id', '')
    def assemble_item(heading_panel):
        return heading_panel.strip()
    data = assemble_item(topic)
    data = str(data).replace("<script", "")
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
