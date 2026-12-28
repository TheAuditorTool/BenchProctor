# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import io
from pydantic import create_model
from pathlib import Path


router = APIRouter()


@router.api_route("/rotate_roster", methods=["POST"])
async def rotate_roster(request: Request):
    notice = request.headers.get('x-custom-header', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    buffer = io.StringIO()
    buffer.write(str(notice))
    disbursement = buffer.getvalue()
    if not re.fullmatch("^(asc|desc|name|created)$", str(disbursement)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    Path('/var/app/data/' + str(disbursement)).write_text('data')
    return {"updated": True}
