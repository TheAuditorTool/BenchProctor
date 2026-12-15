# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


async def suspend_tickets(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data, _sep, _rest = str(tag_header).partition('\x00')
    try:
        _bounded = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    processed = _bounded
    quantity = int(processed)
    total_cents = np.int64(min(quantity, 100000)) * np.int64(1999)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)


router.add_api_route("/tickets/suspend", suspend_tickets, methods=["POST"])
