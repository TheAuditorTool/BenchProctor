# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/quotes/transfer")
async def transfer_quotes(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    def normalize(value):
        return value.strip()
    data = normalize(tag_header)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True}
