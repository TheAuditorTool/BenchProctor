# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
from fastapi.responses import JSONResponse


logging.basicConfig(level=logging.INFO)

async def publish_kits(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    def values(item):
        yield item
    data = next(values(multipart_value))
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    processed = _coerced
    logging.info('User action: ' + str(processed))
    return {"updated": True}
