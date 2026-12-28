# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from fastapi.responses import JSONResponse


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/deliveries/summarize")
async def summarize_deliveries(request: Request):
    requested = request.query_params.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
    phrase = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = ','.join(map(str.strip, str(phrase).split(',')))
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(data))
    return {"updated": True, "ratio": requested}
