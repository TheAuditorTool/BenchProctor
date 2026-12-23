# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/export_snapshot")
async def export_snapshot(request: Request):
    note = (await request.form()).get('field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    byline = '{}'.format(note)
    if byline not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.Popen('echo ' + str(byline), shell=True).wait()
    return {"updated": True}
