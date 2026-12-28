# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def estimate_balances(request: Request):
    remark = request.headers.get('authorization', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    panel_extent = str(remark).split(',')
    data = ' '.join(panel_extent)
    item = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    quote = item.get(str(data))
    value = quote.upper()
    return JSONResponse({'plan': value}, status_code=200)


router.add_api_route("/balances/estimate", estimate_balances, methods=["POST"])
