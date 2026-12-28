# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from dataclasses import dataclass


@dataclass
class CasebookBlock:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/show")
async def show_credits(request: Request):
    caption = (await request.form()).get('multipart_field', '')
    outline_slip = CasebookBlock(payload=caption)
    data = outline_slip.payload
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
