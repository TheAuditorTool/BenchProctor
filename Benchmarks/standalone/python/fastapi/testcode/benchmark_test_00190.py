# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from dataclasses import dataclass


@dataclass
class CasebookEntry:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/batch")
async def batch_pledges(request: Request):
    heading = (await request.form()).get('multipart_field', '')
    strip_stack = CasebookEntry(payload=heading)
    data = strip_stack.payload
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
