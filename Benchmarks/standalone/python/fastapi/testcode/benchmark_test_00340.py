# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse


router = APIRouter()


async def archive_contracts(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    data = '%s' % str(xml_value)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    processed = _coerced
    subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
    return {"updated": True}


router.add_api_route("/contracts/archive", archive_contracts, methods=["POST"])
