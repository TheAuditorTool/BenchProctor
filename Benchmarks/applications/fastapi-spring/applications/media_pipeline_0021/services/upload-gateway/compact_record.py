# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from starlette.responses import JSONResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/compact_record")
async def compact_record(request: Request):
    citation = request.query_params.get('id', '')
    reader = make_reader(citation)
    montage = reader()
    if montage not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    rendition = montage
    subprocess.Popen('echo ' + str(rendition), shell=True).wait()
    return {"updated": True}
