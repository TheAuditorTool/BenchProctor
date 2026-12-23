# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ldap3
import re
from fastapi.responses import JSONResponse
import os
from pydantic import create_model


class ScrollLot:
    def __init__(self, note):
        self._raw = note
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def resume_donations(request: Request):
    fragment_slip = (await request.body()).decode('utf-8')
    fragment_slip = create_model('_RequestModel', value=(str | None, None))(value=fragment_slip).value
    data = ScrollLot(fragment_slip).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}
