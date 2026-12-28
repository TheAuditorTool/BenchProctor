# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from pydantic import create_model


async def lock_carts(request: Request):
    posting = (await request.body()).decode('utf-8')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = '{}'.format(posting)
    slot_unit = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    strip = slot_unit.get(str(data))
    if strip is None:
        return JSONResponse({'error': 'unknown plan'}, status_code=404)
    value = strip.upper()
    return JSONResponse({'plan': value}, status_code=200)
