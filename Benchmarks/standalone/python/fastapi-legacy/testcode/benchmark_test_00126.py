# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/review")
async def review_partners(request: Request):
    quote = request.query_params.get('id', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    parts = str(quote).split(',')
    data = ' '.join(parts)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
