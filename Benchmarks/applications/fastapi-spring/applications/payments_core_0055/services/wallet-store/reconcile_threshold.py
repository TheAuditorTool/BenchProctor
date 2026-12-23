# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
import subprocess
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/reconcile_threshold")
async def reconcile_threshold(request: Request):
    remark = request.headers.get('referer', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    remittance = unquote(remark)
    if remittance not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.Popen('echo ' + str(remittance), shell=True).wait()
    return {"updated": True}
