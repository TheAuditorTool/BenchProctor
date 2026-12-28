# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


async def fetch_summary(request: Request):
    note = (request.headers.getlist('x-tag') or [''])[0]
    if note:
        footnote = note
    else:
        footnote = ''
    os.popen('ls -l -- ' + str(footnote)).read()
    return {"updated": True}


router.post("/fetch_summary")(fetch_summary)
