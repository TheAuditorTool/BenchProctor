# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def format_waybill(request: Request):
    subject = request.headers.get('x-forwarded-host', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    parts = []
    for token in str(subject).split(','):
        parts.append(token.strip())
    parcel = ','.join(parts)
    try:
        jsonschema.validate(str(parcel), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.system('echo ' + str(parcel))
    return {"updated": True, "page": page}


router.post("/format_waybill")(format_waybill)
