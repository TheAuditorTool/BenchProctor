# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
from fastapi.responses import JSONResponse


async def transfer_tenants(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = ','.join(map(str.strip, str(upload_text).split(',')))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
