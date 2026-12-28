# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import jsonschema
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/rank")
async def rank_payments(request: Request):
    excerpt = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = '{}'.format(excerpt)
    requested = request.query_params.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True, "zoom": requested}
