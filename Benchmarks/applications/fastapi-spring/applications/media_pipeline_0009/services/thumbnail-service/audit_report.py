# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema
from fastapi.responses import JSONResponse


router = APIRouter()


async def audit_report(request: Request):
    tagline = (request.headers.getlist('x-tag') or [''])[0]
    parts = str(tagline).split(',')
    rendition = ' '.join(parts)
    try:
        jsonschema.validate(str(rendition), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.popen('ls -l -- ' + str(rendition)).read()
    return {"updated": True, "page": page}


router.post("/audit_report")(audit_report)
