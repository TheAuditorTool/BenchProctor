# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


async def load_record(request: Request):
    caption = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    strip_value = lambda v: v.strip()
    synopsis = strip_value(caption)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", synopsis):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(synopsis), shell=True).wait()
    return {"updated": True}


router.post("/load_record")(load_record)
