# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/audit_workspace")
async def audit_workspace(request: Request):
    heading = (await request.body()).decode('utf-8')
    strip_value = lambda v: v.strip()
    excerpt = strip_value(heading)
    if excerpt not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    snippet = excerpt
    os.system('echo ' + str(snippet))
    return {"updated": True}
