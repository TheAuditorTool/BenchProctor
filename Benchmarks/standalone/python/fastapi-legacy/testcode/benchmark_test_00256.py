# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from Crypto.Hash import SHA256
from Crypto.Hash import HMAC
import os
from fastapi import Form
from fastapi.responses import JSONResponse


async def close_lessons(request: Request, field: str = Form('')):
    slot = field
    data = ','.join(map(str.strip, str(slot).split(',')))
    digest = HMAC.new(os.environ['DIGEST_KEY'].encode(), msg=str(data).encode(), digestmod=SHA256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
