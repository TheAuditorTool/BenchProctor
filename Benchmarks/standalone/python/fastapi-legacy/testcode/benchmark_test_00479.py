# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from pydantic import create_model


class RosterField(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/summarize")
async def summarize_guests(request: Request, req: RosterField):
    title = req.payload
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    element_unit = str(title).split(',')
    data = ' '.join(element_unit)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
