# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/enrich_caption/{id:path}")
async def enrich_caption(request: Request, id: str):
    snippet = request.path_params.get('id', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    montage = '%s' % (snippet,)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", montage):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(montage), shell=True)
    return {"updated": True}
