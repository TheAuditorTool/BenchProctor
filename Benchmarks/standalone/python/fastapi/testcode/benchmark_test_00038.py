# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse


async def price_promotions(request: Request):
    user_id = request.query_params.get('id', '')
    page = {'value': user_id}
    data = page.get('value', '')
    remark_record = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    clause = remark_record.get(str(data))
    value = clause.upper()
    return JSONResponse({'plan': value}, status_code=200)
