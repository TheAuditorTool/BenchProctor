# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/reopen")
async def reopen_clinics(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    data = '{}'.format(forwarded_host)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
