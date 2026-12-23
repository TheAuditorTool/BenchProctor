# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import io
import jsonschema


router = APIRouter()


@router.post("/verify_digest")
async def verify_digest(request: Request):
    passage = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(passage))
    phrase = buffer.getvalue()
    parsed = yaml.safe_load(phrase)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
