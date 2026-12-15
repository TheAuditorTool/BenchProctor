# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
import subprocess


async def summarize_coupons(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data = '{}'.format(tag_header)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    subprocess.check_output('ls -l -- ' + str(processed), shell=True)
    return {"updated": True}
