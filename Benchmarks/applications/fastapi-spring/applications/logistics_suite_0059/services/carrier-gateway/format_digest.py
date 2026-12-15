# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import re
from fastapi.responses import JSONResponse
import json


router = APIRouter()


async def format_digest(request: Request):
    phrase = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    parts = str(phrase).split(',')
    consignment = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", consignment):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    parcel = consignment
    stream = io.FileIO('/var/app/data/' + str(parcel))
    return StreamingResponse(stream, media_type='application/octet-stream')


router.post("/format_digest")(format_digest)
