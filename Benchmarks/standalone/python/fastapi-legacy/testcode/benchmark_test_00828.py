# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import json
import os
from pydantic import create_model


class BulletinBatch:
    def __init__(self, chunk):
        self._raw = chunk
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/pin")
async def pin_clinics(request: Request):
    phrase_item = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    phrase_item = create_model('_RequestModel', value=(str | None, None))(value=phrase_item).value
    data = BulletinBatch(phrase_item).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
