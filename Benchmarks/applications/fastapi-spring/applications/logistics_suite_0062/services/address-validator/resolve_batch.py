# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from fastapi.responses import JSONResponse


router = APIRouter()


async def resolve_batch(request: Request):
    tagline = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    parcel = '%s' % (tagline,)
    try:
        jsonschema.validate(str(parcel), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    consignment = parcel
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.Popen('echo ' + str(consignment), shell=True).wait()
    return {"updated": True, "page": page}


router.add_api_route("/resolve_batch", resolve_batch, methods=["POST"])
