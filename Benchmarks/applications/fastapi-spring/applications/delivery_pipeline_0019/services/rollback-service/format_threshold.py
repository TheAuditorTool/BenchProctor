# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import subprocess
import jsonschema


router = APIRouter()


@router.api_route("/format_threshold", methods=["POST"])
async def format_threshold(request: Request):
    memo = request.headers.get('referer', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    subject = '{}'.format(memo)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", subject):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(subject), text=True, capture_output=True)
    return {"updated": True}
