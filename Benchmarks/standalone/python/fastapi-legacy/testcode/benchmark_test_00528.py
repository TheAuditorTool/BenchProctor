# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from pydantic import create_model


router = APIRouter()


@router.post("/grants/rank")
async def rank_grants(request: Request):
    element = request.headers.get('referer', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    data = str(element).replace('\x00', '')
    return RedirectResponse(url=str(data))
