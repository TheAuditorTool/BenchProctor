# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.api_route("/vendors/batch", methods=["POST"])
async def batch_vendors(request: Request):
    paragraph = (request.headers.getlist('x-tag') or [''])[0]
    data = ' '.join(str(paragraph).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.system('echo ' + str(data))
    return {"updated": True}
