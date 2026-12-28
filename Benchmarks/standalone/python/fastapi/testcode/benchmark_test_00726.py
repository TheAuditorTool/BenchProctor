# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
import re
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model


async def reschedule_ratings(request: Request):
    paragraph = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = '%s' % str(paragraph)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
