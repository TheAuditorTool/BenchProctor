# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/summarize_receipt")
async def summarize_receipt(request: Request):
    citation = (await request.form()).get('field', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", citation):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    inquiry = citation
    subprocess.run('echo ' + str(inquiry), shell=True)
    return {"updated": True}
