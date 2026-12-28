# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


async def enrich_threshold(request: Request):
    wording = (await request.body()).decode('utf-8')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    ledger = str(wording).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(ledger)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run('echo ' + str(ledger), shell=True)
    return {"updated": True}


router.post("/enrich_threshold")(enrich_threshold)
