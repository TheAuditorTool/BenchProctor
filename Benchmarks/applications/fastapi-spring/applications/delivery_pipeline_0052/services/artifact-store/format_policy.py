# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import base64
from pydantic import create_model


router = APIRouter()


async def format_policy(request: Request):
    synopsis = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    citation = '%s' % (synopsis,)
    subprocess.Popen('echo ' + str(citation), shell=True).wait()
    return {"updated": True}


router.post("/format_policy")(format_policy)
