# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/format_stream", methods=["POST"])
async def format_stream(request: Request):
    citation = request.headers.get('user-agent', '')
    rendition = '{}'.format(citation)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.system('echo ' + str(rendition))
    return {"updated": True, "page": page}
