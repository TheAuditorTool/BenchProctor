# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse


router = APIRouter()


async def summarize_record(request: Request):
    snippet = (await request.json()).get('payload', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", snippet):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(snippet))
    return {"updated": True}


router.add_api_route("/summarize_record", summarize_record, methods=["POST"])
