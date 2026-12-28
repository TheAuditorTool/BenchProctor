# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import jsonschema
from fastapi.responses import JSONResponse
import os


router = APIRouter()


@router.post("/patients/reschedule")
async def reschedule_patients(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    def gather_line(section):
        return section.strip()
    data = gather_line(tag_value)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
