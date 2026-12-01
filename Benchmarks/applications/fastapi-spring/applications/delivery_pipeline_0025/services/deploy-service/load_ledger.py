# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/load_ledger")
async def load_ledger(request: Request):
    note = request.query_params.get('id', '')
    footnote = note if note else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(footnote)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    preface = footnote
    subprocess.Popen('echo ' + str(preface), shell=True).wait()
    return {"updated": True}
