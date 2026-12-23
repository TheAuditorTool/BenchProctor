# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/parcels/transfer", methods=["POST"])
async def transfer_parcels(request: Request):
    posting = request.headers.get('user-agent', '')
    if posting:
        data = posting
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True}
