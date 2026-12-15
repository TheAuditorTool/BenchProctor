# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from starlette.responses import PlainTextResponse


async def restore_receipts(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    parts = str(forwarded_host).split(',')
    data = ' '.join(parts)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
