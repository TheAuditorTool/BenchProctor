# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
import jsonschema
from fastapi.responses import JSONResponse
import subprocess
from pydantic import Field, ValidationError, create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/tenants/suspend")
async def suspend_tenants(request: Request):
    requested = request.query_params.get('offset', '0')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9_.%]+$")))(value=str(requested))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    tile = (await request.body()).decode('utf-8')
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    reader = make_reader(tile)
    data = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True, "offset": requested}
