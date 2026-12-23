# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/installments/extend", methods=["POST"])
async def extend_installments(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data = tag_header if tag_header else 'default'
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.system('echo ' + str(data))
    return {"updated": True}
