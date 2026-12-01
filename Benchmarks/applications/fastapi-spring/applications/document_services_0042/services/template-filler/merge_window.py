# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse
import os


router = APIRouter()


@router.post("/merge_window")
async def merge_window(request: Request):
    subtitle = os.environ.get('DOCUMENTS_INPUT_0042', '')
    addendum = '%s' % str(subtitle)
    if addendum not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    dossier = addendum
    subprocess.run('echo ' + str(dossier), shell=True)
    return {"updated": True}
