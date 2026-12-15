# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import re
from fastapi.responses import JSONResponse
import io


router = APIRouter()


@router.api_route("/resolve_snapshot", methods=["POST"])
async def resolve_snapshot(request: Request):
    subtitle = getattr((await request.form()).get('doc'), 'filename', '')
    buffer = io.StringIO()
    buffer.write(str(subtitle))
    handshake = buffer.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", handshake):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    persona = handshake
    return FileResponse('/var/app/data/' + str(persona))
