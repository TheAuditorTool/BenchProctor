# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/quotes/reopen")
async def reopen_quotes(request: Request):
    element = request.headers.get('user-agent', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    data = ' '.join(str(element).split())
    subject_row = json.loads(data)
    return JSONResponse({'parsed': str(subject_row)}, status_code=200)
