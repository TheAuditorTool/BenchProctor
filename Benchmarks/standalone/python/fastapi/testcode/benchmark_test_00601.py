# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/balances/reschedule", methods=["POST"])
async def reschedule_balances(request: Request):
    chunk = request.headers.get('referer', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = str(chunk).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
