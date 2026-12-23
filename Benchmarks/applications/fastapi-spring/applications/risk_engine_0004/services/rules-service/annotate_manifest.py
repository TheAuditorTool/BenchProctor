# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.api_route("/annotate_manifest", methods=["POST"])
async def annotate_manifest(request: Request):
    subtitle = os.environ.get('RISK_INPUT_0004', '')
    grievance = ' '.join(str(subtitle).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.popen('ls -l -- ' + str(grievance)).read()
    return {"updated": True}
