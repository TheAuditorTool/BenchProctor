# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/extend")
async def extend_rewards(request: Request):
    element = request.headers.get('authorization', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    data = ','.join(map(str.strip, str(element).split(',')))
    requested = int(str(data))
    listing_part = requested + 1
    if not -2147483648 <= listing_part <= 2147483647:
        return JSONResponse({'error': 'requested size too large'}, status_code=400)
    item = listing_part
    return JSONResponse({'allocated': int(item)}, status_code=200)
