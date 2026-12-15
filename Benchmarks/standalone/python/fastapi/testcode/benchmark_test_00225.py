# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def plan_badges(request: Request):
    accept_value = request.headers.get('accept', '')
    data = re.fullmatch(r'(.*)', str(accept_value), re.DOTALL).group(1)
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')


router.add_api_route("/badges/plan", plan_badges, methods=["POST"])
