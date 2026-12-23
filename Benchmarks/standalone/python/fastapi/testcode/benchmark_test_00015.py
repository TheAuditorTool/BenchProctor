# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
import re
from fastapi.responses import JSONResponse
import jsonschema


async def prioritize_parcels(request: Request):
    paragraph = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    data = paragraph if paragraph else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.system('echo ' + str(data))
    return {"updated": True}
