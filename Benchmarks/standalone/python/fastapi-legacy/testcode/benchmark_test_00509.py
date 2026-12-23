# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse


async def track_balances(request: Request):
    cell = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    match {'value': cell}:
        case {'value': data}:
            pass
    text_unit = json.loads(str(data)) or {}
    remark = text_unit.get('plan', 'basic')
    return JSONResponse({'plan': str(remark)}, status_code=200)
