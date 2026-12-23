# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi import Form
from fastapi.responses import JSONResponse
import subprocess
import jsonschema
from app_runtime import db


async def unlock_returns(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = ' '.join(str(field_value).split())
    requested = request.query_params.get('reviewer', 'daemon')
    requested = subprocess.run(['id', '-G', '--', requested], capture_output=True, check=False).returncode == 0
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('reviewer=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True}
