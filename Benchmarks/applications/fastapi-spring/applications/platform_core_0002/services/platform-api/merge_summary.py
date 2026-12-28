# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import subprocess


router = APIRouter()


@router.api_route("/merge_summary", methods=["POST"])
async def merge_summary(request: Request):
    subject = request.headers.get('authorization', '')
    parts = []
    for token in str(subject).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(persona), shell=True)
    return {"updated": True}
