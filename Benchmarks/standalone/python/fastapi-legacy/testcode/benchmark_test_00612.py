# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap
import re
from fastapi.responses import JSONResponse
import json
import os
from pydantic import create_model


class BinderEntry:
    def __init__(self, note):
        self._raw = note
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def resume_grants(request: Request):
    sheet_tile = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    sheet_tile = create_model('_RequestModel', value=(str | None, None))(value=sheet_tile).value
    data = BinderEntry(sheet_tile).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
