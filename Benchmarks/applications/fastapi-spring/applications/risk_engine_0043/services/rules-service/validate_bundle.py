# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def validate_bundle(request: Request):
    notice = (await request.body()).decode('utf-8')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    verdict = str(notice).replace('\x00', '')
    if verdict not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    grievance = verdict
    os.system('echo ' + str(grievance))
    return {"updated": True}


router.add_api_route("/validate_bundle", validate_bundle, methods=["POST"])
