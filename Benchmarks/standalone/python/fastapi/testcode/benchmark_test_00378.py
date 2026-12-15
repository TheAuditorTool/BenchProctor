# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse


async def suspend_promotions(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    data = [item for item in [multipart_value, None] if item is not None][0]
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    processed = _coerced
    eval(str(processed))
    return {"updated": True}
