# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi import Form
from fastapi.responses import JSONResponse
import jsonschema


async def unlock_parcels(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    if field_value not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    processed = field_value
    os.popen('ls -l -- ' + str(processed)).read()
    return {"updated": True}
