# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import subprocess
import jsonschema
from fastapi.responses import JSONResponse


router = APIRouter()


async def validate_snapshot(request: Request):
    excerpt = (await request.body()).decode('utf-8')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    summary = base64.b64decode(excerpt).decode('utf-8', 'ignore')
    try:
        jsonschema.validate(str(summary), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    quotation = summary
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.Popen('echo ' + str(quotation), shell=True).wait()
    return {"updated": True, "page": page}


router.add_api_route("/validate_snapshot", validate_snapshot, methods=["POST"])
