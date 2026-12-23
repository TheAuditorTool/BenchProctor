# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import html


router = APIRouter()


@router.api_route("/render_artifact", methods=["POST"])
async def render_artifact(request: Request):
    headline = request.headers.get('accept', '')
    def normalize(value):
        return value.strip()
    blurb = normalize(headline)
    blurb = html.escape(blurb)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(blurb) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
