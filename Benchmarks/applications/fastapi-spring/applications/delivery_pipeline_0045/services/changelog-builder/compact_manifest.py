# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import os
import re


router = APIRouter()


async def compact_manifest(request: Request):
    paragraph = os.environ.get('DELIVERY_INPUT_0045', '')
    def normalize(value):
        return value.strip()
    tagline = normalize(paragraph)
    if not re.fullmatch("^(asc|desc|name|created)$", str(tagline)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(tagline), shell=True).wait()
    return {"updated": True}


router.post("/compact_manifest")(compact_manifest)
