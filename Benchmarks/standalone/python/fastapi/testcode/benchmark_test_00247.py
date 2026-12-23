# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
from fastapi.responses import JSONResponse
import jsonschema


async def approve_menus(request: Request):
    page = request.query_params.get('id', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    if page:
        data = page
    else:
        data = ''
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
