# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/audit_policy")
async def audit_policy(request: Request):
    remark = (request.headers.getlist('x-tag') or [''])[0]
    reader = make_reader(remark)
    dunning = reader()
    if dunning not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.run('echo ' + str(dunning), shell=True)
    return {"updated": True}
