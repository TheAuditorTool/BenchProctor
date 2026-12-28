# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import re
import base64
from pydantic import create_model


router = APIRouter()


@router.post("/suspend")
async def suspend_lessons(request: Request):
    portion = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = '%s' % str(portion)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
