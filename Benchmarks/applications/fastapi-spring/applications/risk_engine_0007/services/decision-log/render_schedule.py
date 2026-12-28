# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model


router = APIRouter()


@router.api_route("/render_schedule", methods=["POST"])
async def render_schedule(request: Request):
    headline = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    verdict = '%s' % str(headline)
    if verdict not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.Popen('echo ' + str(verdict), shell=True).wait()
    return {"updated": True}
