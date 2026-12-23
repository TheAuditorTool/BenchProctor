# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/channels/assign", methods=["POST"])
async def assign_channels(request: Request):
    listing = request.headers.get('x-forwarded-host', '')
    data = ','.join(map(str.strip, str(listing).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True}
