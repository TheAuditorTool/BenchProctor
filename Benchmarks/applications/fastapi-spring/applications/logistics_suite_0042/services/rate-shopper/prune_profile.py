# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import subprocess


router = APIRouter()


@router.post("/prune_profile")
async def prune_profile(request: Request):
    blurb = request.headers.get('authorization', '')
    consignment = blurb if blurb else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(consignment)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    parcel = consignment
    subprocess.run(['sh'], input='ls -l -- ' + str(parcel), text=True, capture_output=True)
    return {"updated": True}
