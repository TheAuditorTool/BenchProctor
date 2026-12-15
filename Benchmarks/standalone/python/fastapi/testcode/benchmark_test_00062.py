# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/vouchers/resume/{id:path}", methods=["POST"])
async def resume_vouchers(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = ' '.join(str(path_value).split())
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
