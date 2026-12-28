# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/audit_macro")
async def audit_macro(request: Request):
    note = os.environ.get('SUPPORT_INPUT_0057', '')
    kind = 'json' if str(note).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            grievance = str(note).strip()
        case _:
            grievance = str(note)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(grievance))
    return {"updated": True}
