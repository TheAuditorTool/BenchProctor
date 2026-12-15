# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def annotate_ledger(request: Request):
    excerpt = request.cookies.get('session_token', '')
    strip_value = lambda v: v.strip()
    summary = strip_value(excerpt)
    if not re.fullmatch("^(asc|desc|name|created)$", str(summary)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    quotation = summary
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(quotation))
    return {"updated": True}


router.add_api_route("/annotate_ledger", annotate_ledger, methods=["POST"])
