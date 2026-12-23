# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/terms/summarize")
async def summarize_terms(request: Request):
    summary = ((await request.form()).getlist('tags') or [''])[0]
    data = re.fullmatch(r'(.*)', str(summary), re.DOTALL).group(1)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(row_lot) <= 32 for row_lot in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return Response(headers={'Refresh': '0; url=' + str(data)})
