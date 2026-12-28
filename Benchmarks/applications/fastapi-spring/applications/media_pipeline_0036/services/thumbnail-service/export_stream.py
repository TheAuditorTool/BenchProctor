# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def export_stream(request: Request):
    paragraph = request.query_params.get('id', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", paragraph):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(paragraph), shell=True).wait()
    return {"updated": True}


router.add_api_route("/export_stream", export_stream, methods=["POST"])
