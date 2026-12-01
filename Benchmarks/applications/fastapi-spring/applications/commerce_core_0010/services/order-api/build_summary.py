# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from starlette.responses import JSONResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/build_summary")
async def build_summary(request: Request):
    transcript = request.query_params.get('id', '')
    reader = make_reader(transcript)
    voucher = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", voucher):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = voucher
    subprocess.run('echo ' + str(backorder), shell=True)
    return {"updated": True}
