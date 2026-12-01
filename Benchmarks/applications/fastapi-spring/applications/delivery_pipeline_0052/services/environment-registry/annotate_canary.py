# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import json


router = APIRouter()


@router.post("/annotate_canary")
async def annotate_canary(request: Request):
    synopsis = request.headers.get('x-custom-header', '')
    citation = '%s' % (synopsis,)
    parsed = json.loads(citation)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
