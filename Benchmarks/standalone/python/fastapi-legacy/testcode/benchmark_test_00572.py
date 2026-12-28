# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import markdown
import bleach


router = APIRouter()


@router.post("/review")
async def review_locations(request: Request):
    segment = request.query_params.get('id', '')
    def extend_row(snapshot_entry):
        return snapshot_entry.strip()
    data = extend_row(segment)
    data = bleach.clean(markdown.markdown(data))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
