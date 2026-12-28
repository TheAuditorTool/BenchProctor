# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
import re
from fastapi.responses import JSONResponse
import jsonschema


async def lock_contacts(request: Request):
    listing = request.headers.get('accept', '')
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    data = '%s' % (listing,)
    requested = request.query_params.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return {"updated": True, "tab": requested}
