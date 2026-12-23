# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import subprocess


router = APIRouter()


@router.api_route("/reconcile_threshold", methods=["POST"])
async def reconcile_threshold(request: Request):
    passage = (request.headers.getlist('x-tag') or [''])[0]
    parts = str(passage).split(',')
    remittance = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(remittance), text=True, capture_output=True)
    return {"updated": True}
