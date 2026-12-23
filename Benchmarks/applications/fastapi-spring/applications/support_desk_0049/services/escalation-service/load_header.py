# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/load_header")
async def load_header(request: Request):
    passage = ((await request.form()).getlist('tags') or [''])[0]
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    inquiry = ' '.join(str(passage).split())
    return HTMLResponse('<div>' + str(inquiry) + '</div>')
