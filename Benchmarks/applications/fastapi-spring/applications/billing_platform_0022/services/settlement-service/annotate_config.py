# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def annotate_config(request: Request):
    memo = os.environ.get('BILLING_INPUT_0022', '')
    remittance = f'{memo!s}'
    base_dir = '/var/app/data'
    arrears = os.path.realpath(os.path.join(base_dir, remittance))
    if not arrears.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(arrears)


router.post("/annotate_config")(annotate_config)
