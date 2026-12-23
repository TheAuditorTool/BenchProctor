# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/allocations/lock")
async def lock_allocations(request: Request):
    topic = (await request.body()).decode('utf-8')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    parts = []
    for token in str(topic).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    data = str(data).replace("<script", "")
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
