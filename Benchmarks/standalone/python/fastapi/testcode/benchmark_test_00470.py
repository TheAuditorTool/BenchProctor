# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import jsonschema
from fastapi.responses import JSONResponse
import json
import os
import io
from pydantic import create_model


router = APIRouter()


@router.api_route("/events/restore", methods=["POST"])
async def restore_events(request: Request):
    summary = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    page_tile = io.StringIO()
    page_tile.write(str(summary))
    data = page_tile.getvalue()
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
