# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


def adapt_stack(field):
    def settle_item():
        return field.strip()
    return settle_item

router = APIRouter()


@router.post("/track")
async def track_timesheets(request: Request):
    requested = request.query_params.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    paragraph_card = getattr((await request.form()).get('upload'), 'filename', '')
    paragraph_card = create_model('_RequestModel', value=(str | None, None))(value=paragraph_card).value
    part = adapt_stack(paragraph_card)
    data = part()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True, "direction": requested}
