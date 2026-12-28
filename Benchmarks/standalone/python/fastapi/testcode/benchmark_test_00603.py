# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import Form
from fastapi.responses import JSONResponse
import re
import subprocess
import jsonschema


async def assign_suppliers(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = ' '.join(str(field_value).split())
    requested = request.query_params.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True, "direction": requested}
