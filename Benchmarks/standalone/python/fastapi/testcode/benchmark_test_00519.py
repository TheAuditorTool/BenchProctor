# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/installments/approve")
async def approve_installments(request: Request):
    origin_value = request.headers.get('origin', '')
    options = {'value': '', 'mode': 'plain'} | {'value': origin_value}
    data = options['value']
    documents = [json.loads(line) for line in str(data).splitlines() if line.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)
