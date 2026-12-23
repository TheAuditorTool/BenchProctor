# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from fastapi.responses import JSONResponse
import json
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/reconcile_roster", methods=["POST"])
async def reconcile_roster(request: Request):
    citation = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    parts = []
    for token in str(citation).split(','):
        parts.append(token.strip())
    rendition = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(rendition)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return StreamingResponse(iter(['<div>' + str(rendition) + '</div>']), media_type='text/html')
