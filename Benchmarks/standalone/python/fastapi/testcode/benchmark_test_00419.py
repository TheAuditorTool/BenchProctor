# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
from fastapi.responses import JSONResponse
import re


async def merge_enrollments(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = str(upload_text)[:1048576]
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    print('user action: ' + str(processed), file=sys.stderr)
    return {"updated": True}
