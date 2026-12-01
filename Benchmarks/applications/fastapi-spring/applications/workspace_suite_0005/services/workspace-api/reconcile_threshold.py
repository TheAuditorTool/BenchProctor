# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/reconcile_threshold")
async def reconcile_threshold(request: Request):
    citation = (await request.json()).get('payload', '')
    parts = str(citation).split(',')
    snippet = ' '.join(parts)
    try:
        jsonschema.validate(str(snippet), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    caption = snippet
    subprocess.Popen('echo ' + str(caption), shell=True).wait()
    return {"updated": True}
