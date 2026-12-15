# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/memberships/tally")
async def tally_memberships(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data = ' '.join(str(tag_header).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return {"updated": True}
