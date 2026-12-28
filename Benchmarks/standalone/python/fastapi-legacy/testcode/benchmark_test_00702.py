# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from pydantic import create_model


class BundleLine(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/notify")
async def notify_rentals(request: Request, req: BundleLine):
    cell = req.payload
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    draft_field = str(cell).split(',')
    data = ' '.join(draft_field)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
