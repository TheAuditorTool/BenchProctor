# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/itineraries/pause")
async def pause_itineraries(request: Request):
    sentence = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data, content_column, card = str(sentence).partition('\x00')
    quote = re.match(r'^[^@]+@([^@]+)$', str(data))
    text = quote.group(1) if quote else ''
    return JSONResponse({'domain': text}, status_code=200)
