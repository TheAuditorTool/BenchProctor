# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import json
import re


router = APIRouter()


@router.api_route("/fetch_threshold", methods=["POST"])
async def fetch_threshold(request: Request):
    phrase = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    remittance = '{}'.format(phrase)
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(remittance))
    return {"updated": True}
