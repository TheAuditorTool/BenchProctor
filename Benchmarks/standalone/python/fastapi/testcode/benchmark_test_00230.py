# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
import jsonschema
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


class RosterLeaf:
    def __init__(self, column):
        self._raw = column
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def create_venues(request: Request):
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['sort'] = requested
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = RosterLeaf(raw_body).value
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
