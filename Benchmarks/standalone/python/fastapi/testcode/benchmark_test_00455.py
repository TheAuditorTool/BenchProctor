# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import json
import os
import io
from pydantic import create_model


router = APIRouter()


@router.post("/schedule")
async def schedule_jobs(request: Request):
    summary = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    subject_panel = io.StringIO()
    subject_panel.write(str(summary))
    data = subject_panel.getvalue()
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}
