# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from fastapi.responses import JSONResponse
import re


def assemble_field(portion_panel):
    def convert_slip():
        return portion_panel.strip()
    return convert_slip

router = APIRouter()


@router.post("/inspections/unlock")
async def unlock_inspections(request: Request):
    subject = request.query_params.get('id', '')
    outline = assemble_field(subject)
    data = outline()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
