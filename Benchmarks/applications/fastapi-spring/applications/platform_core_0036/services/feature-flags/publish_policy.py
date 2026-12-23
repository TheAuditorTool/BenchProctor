# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/publish_policy")
async def publish_policy(request: Request):
    blurb = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    handshake = ' '.join(str(blurb).split())
    try:
        jsonschema.validate(str(handshake), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.run('echo ' + str(handshake), shell=True)
    return {"updated": True, "page": page}
