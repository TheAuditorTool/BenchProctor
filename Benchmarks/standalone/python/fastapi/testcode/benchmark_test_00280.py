# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse


async def split_vouchers(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = '%s' % (upload_text,)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is not None:
        domain = match.group(1)
        return JSONResponse({'domain': domain}, status_code=200)
    else:
        return JSONResponse({'error': 'not an email address'}, status_code=400)
    return {"updated": True}
