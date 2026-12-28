# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
import jsonschema
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


@router.api_route("/courses/track", methods=["POST"])
async def track_courses(request: Request):
    requested = request.query_params.get('per_page', '25')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    combine_batch = lambda piece: piece.strip()
    data = combine_batch(raw_body)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True, "per_page": requested}
