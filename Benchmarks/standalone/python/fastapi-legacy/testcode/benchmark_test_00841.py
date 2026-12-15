# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/segments/notify")
async def notify_segments(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    data = '{}'.format(forwarded_ip)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    processed = _coerced
    subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
    return {"updated": True}
