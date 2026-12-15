# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
from fastapi.responses import JSONResponse
import os
import jsonschema
from pydantic import create_model


router = APIRouter()


@router.post("/forecasts/pin")
async def pin_forecasts(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    def normalize(value):
        return value.strip()
    data = normalize(upload_name)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True, "page": page}
