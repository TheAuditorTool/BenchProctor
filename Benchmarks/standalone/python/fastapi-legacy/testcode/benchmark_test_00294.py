# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import jsonschema
from fastapi.responses import JSONResponse
import os
import contextvars


chapter_card: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def resume_departments(request: Request):
    requested = request.query_params.get('offset', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
        except jsonschema.ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
    element = request.cookies.get('session_token', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    chapter_card.set(element)
    data = chapter_card.get()
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True, "offset": requested}


router.add_api_route("/departments/resume", resume_departments, methods=["POST"])
