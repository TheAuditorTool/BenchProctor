# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from fastapi.responses import JSONResponse


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/suppliers/schedule")
async def schedule_suppliers(request: Request):
    phrase = request.cookies.get('session_token', '')
    data = bytes.fromhex(phrase).decode('utf-8', 'ignore')
    requested = request.query_params.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True, "ratio": requested}
