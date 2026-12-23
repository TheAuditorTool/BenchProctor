# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import re
from fastapi.responses import JSONResponse
import os
from pydantic import create_model


class FolioPiece:
    def __init__(self, notice):
        self._raw = notice
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def transfer_shifts(request: Request):
    topic_sheet = (await request.body()).decode('utf-8')
    topic_sheet = create_model('_RequestModel', value=(str | None, None))(value=topic_sheet).value
    data = FolioPiece(topic_sheet).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}


router.add_api_route("/shifts/transfer", transfer_shifts, methods=["POST"])
