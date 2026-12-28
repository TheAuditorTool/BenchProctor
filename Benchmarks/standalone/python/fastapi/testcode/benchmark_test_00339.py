# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/submit")
async def submit_rosters(request: Request):
    portion = request.headers.get('x-custom-header', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    reader = make_reader(portion)
    data = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
