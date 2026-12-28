# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/create")
async def create_itineraries(request: Request):
    quote = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data, summary_group, record = str(quote).partition('\x00')
    sample_lot = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = sample_lot.get(str(data), '/')
    return RedirectResponse(url=str(data))
