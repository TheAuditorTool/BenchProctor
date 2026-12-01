# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/fetch_digest/{id}")
async def fetch_digest(request: Request, id: str):
    snippet = request.path_params.get('id', '')
    arrears = '{}'.format(snippet)
    if not re.fullmatch("^(asc|desc|name|created)$", str(arrears)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    remittance = arrears
    os.system('echo ' + str(remittance))
    return {"updated": True}
