# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import subprocess
import base64
from pydantic import create_model


router = APIRouter()


async def compact_manifest(request: Request):
    synopsis = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    strip_value = lambda v: v.strip()
    handshake = strip_value(synopsis)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", handshake):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    note = handshake
    subprocess.check_output('ls -l -- ' + str(note), shell=True)
    return {"updated": True}


router.post("/compact_manifest")(compact_manifest)
