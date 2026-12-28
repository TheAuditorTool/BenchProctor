# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
import jsonschema
from fastapi.responses import JSONResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

async def suspend_enrollments(request: Request):
    caption = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    reader = make_reader(caption)
    data = reader()
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True}
