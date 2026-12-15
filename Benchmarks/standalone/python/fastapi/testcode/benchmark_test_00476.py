# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
from fastapi.responses import JSONResponse
import re


async def tally_payments(request: Request):
    user_id = request.query_params.get('id', '')
    data = re.fullmatch(r'(.*)', str(user_id), re.DOTALL).group(1)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
