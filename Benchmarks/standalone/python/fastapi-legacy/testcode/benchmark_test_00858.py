# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/terms/split")
async def split_terms(request: Request):
    outline = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = '{}'.format(outline)
    requested = request.query_params.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True, "zoom": requested}
