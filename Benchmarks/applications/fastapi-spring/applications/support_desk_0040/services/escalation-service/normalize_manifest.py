# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import html


router = APIRouter()


@router.api_route("/normalize_manifest", methods=["POST"])
async def normalize_manifest(request: Request):
    wording = request.headers.get('x-custom-header', '')
    grievance = wording if wording else 'default'
    grievance = html.escape(grievance)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(grievance) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
