# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def audit_batch(request: Request):
    subject = request.query_params.get('id', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    persona = '%s' % (subject,)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", persona):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    handshake = persona
    subprocess.Popen('echo ' + str(handshake), shell=True).wait()
    return {"updated": True}


router.post("/audit_batch")(audit_batch)
