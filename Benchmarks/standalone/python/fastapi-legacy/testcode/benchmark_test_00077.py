# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


async def create_returns(request: Request):
    requested = request.query_params.get('tool', '')
    if requested:
        if requested not in ('ls', 'cat', 'date', 'whoami'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
    phrase = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    data = ' '.join(str(phrase).split())
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9_.%]+\\Z")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True, "tool": requested}
