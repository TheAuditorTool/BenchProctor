# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/fulfillments/show", methods=["POST"])
async def show_fulfillments(request: Request):
    requested = request.query_params.get('tool', '')
    if requested:
        if requested not in ('ls', 'cat', 'date', 'whoami'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
    field = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    data = ' '.join(str(field).split())
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True, "tool": requested}
