# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from pydantic import create_model


async def approve_partners(request: Request):
    block = (request.headers.getlist('x-tag') or [''])[0]
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data = '%s' % (block,)
    record_group = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    cell = record_group.get(str(data))
    value = cell.upper()
    return JSONResponse({'plan': value}, status_code=200)
