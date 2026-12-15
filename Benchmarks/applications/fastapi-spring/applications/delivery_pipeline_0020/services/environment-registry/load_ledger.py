# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import PlainTextResponse
from pydantic import create_model


router = APIRouter()


async def load_ledger(request: Request):
    summary = getattr((await request.form()).get('upload'), 'filename', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    notice = '{}'.format(summary)
    wording = os.path.join('/var/app/data', os.path.basename(notice))
    with open(wording, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.post("/load_ledger")(load_ledger)
