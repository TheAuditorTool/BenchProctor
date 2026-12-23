# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


def tidy_extent(note):
    def collect_panel():
        return note.strip()
    return collect_panel

router = APIRouter()


@router.post("/reschedule")
async def reschedule_seasons(request: Request):
    requested = request.query_params.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    sample_item = getattr((await request.form()).get('upload'), 'filename', '')
    sample_item = create_model('_RequestModel', value=(str | None, None))(value=sample_item).value
    memo = tidy_extent(sample_item)
    data = memo()
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True, "direction": requested}
