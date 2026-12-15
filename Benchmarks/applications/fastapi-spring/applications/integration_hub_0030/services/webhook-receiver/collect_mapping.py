# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def collect_mapping(request: Request):
    phrase = request.headers.get('x-forwarded-host', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    handshake, _sep, _rest = str(phrase).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", handshake):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    paragraph = handshake
    subprocess.run('echo ' + str(paragraph), shell=True)
    return {"updated": True}


router.post("/collect_mapping")(collect_mapping)
