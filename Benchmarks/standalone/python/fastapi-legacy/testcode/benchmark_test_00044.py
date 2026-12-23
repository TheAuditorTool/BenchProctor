# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/reservations/notify", methods=["POST"])
async def notify_reservations(request: Request):
    part = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    match {'value': part}:
        case {'value': data}:
            pass
    entry_stack = json.loads(str(data))
    cell = entry_stack.get('plan', 'basic')
    return JSONResponse({'plan': str(cell)}, status_code=200)
