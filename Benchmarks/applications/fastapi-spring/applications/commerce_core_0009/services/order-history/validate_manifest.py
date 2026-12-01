# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/validate_manifest")
async def validate_manifest(request: Request):
    paragraph = (await request.form()).get('multipart_field', '')
    backorder = paragraph if paragraph else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", backorder):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    voucher = backorder
    with open('/var/app/data/' + str(voucher), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
