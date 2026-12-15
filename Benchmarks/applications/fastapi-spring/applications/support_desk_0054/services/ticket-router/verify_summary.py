# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import subprocess
import jsonschema


router = APIRouter()


@router.api_route("/verify_summary", methods=["POST"])
async def verify_summary(request: Request):
    footnote = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    parts = []
    for token in str(footnote).split(','):
        parts.append(token.strip())
    inquiry = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(inquiry)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    grievance = inquiry
    subprocess.run(['sh'], input='ls -l -- ' + str(grievance), text=True, capture_output=True)
    return {"updated": True}
