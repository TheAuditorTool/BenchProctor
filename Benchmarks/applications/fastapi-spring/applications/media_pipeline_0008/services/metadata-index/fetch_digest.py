# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/fetch_digest")
async def fetch_digest(request: Request):
    note = (await request.body()).decode('utf-8')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    strip_value = lambda v: v.strip()
    montage = strip_value(note)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", montage):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    rendition = montage
    subprocess.run('echo ' + str(rendition), shell=True)
    return {"updated": True}
