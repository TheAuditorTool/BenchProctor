# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def archive_batch(request: Request):
    preface = request.headers.get('x-custom-header', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    parts = []
    for token in str(preface).split(','):
        parts.append(token.strip())
    backorder = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", backorder):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run('echo ' + str(backorder), shell=True)
    return {"updated": True}


router.post("/archive_batch")(archive_batch)
