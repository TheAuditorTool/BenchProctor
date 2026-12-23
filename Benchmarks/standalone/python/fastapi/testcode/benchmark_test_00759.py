# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/cancel")
async def cancel_pledges(request: Request):
    remark = request.headers.get('user-agent', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    parts = str(remark).split(',')
    data = ' '.join(parts)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
