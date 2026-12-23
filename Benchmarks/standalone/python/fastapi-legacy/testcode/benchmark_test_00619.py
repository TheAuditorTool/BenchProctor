# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/hold")
async def hold_grants(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data, element, title_stack = str(tag_header).partition('\x00')
    subprocess.check_output(['ls', '-l', '--', data])
    return {"updated": True}
