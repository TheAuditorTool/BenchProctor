# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/audit_batch", methods=["POST"])
async def audit_batch(request: Request):
    subtitle = request.headers.get('x-forwarded-host', '')
    grievance = '%s' % str(subtitle)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", grievance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return FileResponse('/var/app/data/' + str(grievance))
