# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse


router = APIRouter()


@router.post("/rewards/split")
async def split_rewards(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    fields = {'value': header_value}
    data = fields.get('value', '')
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return RedirectResponse(url=str(processed))
