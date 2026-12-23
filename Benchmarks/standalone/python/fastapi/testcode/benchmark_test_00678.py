# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


@dataclass
class JournalColumn:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/tally")
async def tally_units(request: Request):
    requested = request.query_params.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    entry = request.headers.get('x-forwarded-for', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    detail_page = JournalColumn(payload=entry)
    data = detail_page.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True, "ratio": requested}
