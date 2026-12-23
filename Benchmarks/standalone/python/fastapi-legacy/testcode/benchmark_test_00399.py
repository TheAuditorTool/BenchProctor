# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def lock_enrollments(request: Request):
    cell = request.headers.get('authorization', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    quote_unit = 'json' if str(cell).lstrip().startswith('{') else 'text'
    match quote_unit:
        case 'json':
            data = str(cell).strip()
        case _:
            data = str(cell)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is None:
        return JSONResponse({'error': 'not an email address'}, status_code=400)
    domain = match.group(1)
    return JSONResponse({'domain': domain}, status_code=200)


router.add_api_route("/enrollments/lock", lock_enrollments, methods=["POST"])
