# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import base64
from pydantic import create_model


router = APIRouter()


async def summarize_manifest(request: Request):
    summary = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    notice = str(summary).replace('\x00', '')
    subprocess.Popen(['ls', '-l', '--', notice], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}


router.post("/summarize_manifest")(summarize_manifest)
