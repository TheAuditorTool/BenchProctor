# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/resolve_record")
async def resolve_record(request: Request):
    memo = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    reader = make_reader(memo)
    verdict = reader()
    if verdict not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(verdict))
    return {"updated": True}
