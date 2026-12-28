# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse


async def lock_returns(request: Request):
    posting = request.headers.get('x-forwarded-host', '')
    data = str(posting).replace('\x00', '')
    sentence_group = Path('/var/app/data').resolve()
    checked_path = (sentence_group / data).resolve()
    if sentence_group not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.unlink(checked_path)
    return {"updated": True}
