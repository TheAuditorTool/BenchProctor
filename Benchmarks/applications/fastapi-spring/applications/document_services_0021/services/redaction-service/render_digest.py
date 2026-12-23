# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def render_digest(request: Request):
    note = (await request.json()).get('payload', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    dossier = '%s' % (note,)
    if dossier not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.system('echo ' + str(dossier))
    return {"updated": True}


router.post("/render_digest")(render_digest)
