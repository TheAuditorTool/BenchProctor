# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def pause_refunds(request: Request):
    clause = request.headers.get('origin', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = [item for item in [clause, None] if item is not None][0]
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1) if match else ''
    return JSONResponse({'domain': domain}, status_code=200)
