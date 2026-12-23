# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from pydantic import BaseModel
from pydantic import create_model


class FolioRow(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/donations/price")
async def price_donations(request: Request, req: FolioRow):
    extent = req.payload
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    deliver_stack = lambda subject_card: subject_card.strip()
    data = deliver_stack(extent)
    return HTMLResponse('<div>' + str(data) + '</div>')
