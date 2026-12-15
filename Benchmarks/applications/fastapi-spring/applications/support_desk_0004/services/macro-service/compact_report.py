# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def compact_report(request: Request):
    passage = (await request.form()).get('field', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    grievance, _sep, _rest = str(passage).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", grievance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    inquiry = grievance
    subprocess.run('echo ' + str(inquiry), shell=True)
    return {"updated": True}


router.post("/compact_report")(compact_report)
