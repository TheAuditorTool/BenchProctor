# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from pydantic import create_model


class JournalBlock(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/venues/reopen", methods=["POST"])
async def reopen_venues(request: Request, req: JournalBlock):
    detail = req.payload
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    if detail:
        data = detail
    else:
        data = ''
    data = str(data).replace("<script", "")
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
