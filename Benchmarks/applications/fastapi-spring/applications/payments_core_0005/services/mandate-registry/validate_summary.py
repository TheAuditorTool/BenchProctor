# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.api_route("/validate_summary", methods=["POST"])
async def validate_summary(request: Request):
    transcript = (await request.form()).get('multipart_field', '')
    kind = 'json' if str(transcript).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            disbursement = str(transcript).strip()
        case _:
            disbursement = str(transcript)
    if not re.fullmatch("^(asc|desc|name|created)$", str(disbursement)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    stream = io.FileIO('/var/app/data/' + str(disbursement))
    return StreamingResponse(stream, media_type='application/octet-stream')
