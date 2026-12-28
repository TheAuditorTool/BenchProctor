# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
from fastapi.responses import JSONResponse


logging.basicConfig(level=logging.INFO)

async def reopen_payments(request: Request):
    requested = request.query_params.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
    heading = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = ','.join(map(str.strip, str(heading).split(',')))
    logging.info('User action: ' + str(data))
    return {"updated": True, "ratio": requested}
