# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def publish_snapshot(request: Request):
    memo = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(memo)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(memo), shell=True).wait()
    return {"updated": True}


router.post("/publish_snapshot")(publish_snapshot)
