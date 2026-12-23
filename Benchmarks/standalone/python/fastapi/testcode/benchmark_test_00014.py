# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse


router = APIRouter()


@router.post("/pin")
async def pin_pickups(request: Request):
    block = request.headers.get('authorization', '')
    options = {'value': '', 'mode': 'plain'} | {'value': block}
    data = options['value']
    return RedirectResponse(url=str(data))
