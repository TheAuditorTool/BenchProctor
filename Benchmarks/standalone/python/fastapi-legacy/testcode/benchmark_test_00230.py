# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def finalize_warranties(request: Request):
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('order_by=' + str(requested),))
    cell = (request.headers.getlist('x-tag') or [''])[0]
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    phrase_piece = 'json' if str(cell).lstrip().startswith('{') else 'text'
    match phrase_piece:
        case 'json':
            data = str(cell).strip()
        case _:
            data = str(cell)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}


router.add_api_route("/warranties/finalize", finalize_warranties, methods=["POST"])
