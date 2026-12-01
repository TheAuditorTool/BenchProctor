# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/export_digest")
async def export_digest(request: Request):
    phrase = request.headers.get('x-custom-header', '')
    parcel = str(phrase).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", parcel):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    consignment = parcel
    os.system('echo ' + str(consignment))
    return {"updated": True}
