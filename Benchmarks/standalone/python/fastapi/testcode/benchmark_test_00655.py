# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/reopen")
async def reopen_accounts(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data = tag_header if tag_header else 'default'
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
