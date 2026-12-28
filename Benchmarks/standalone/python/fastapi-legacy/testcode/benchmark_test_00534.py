# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import json
import re
from pydantic import create_model


router = APIRouter()


@router.post("/lock")
async def lock_discounts(request: Request):
    requested = request.query_params.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['order_by'] = requested
    phrase = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    subprocess.Popen(['ls', '-l', '--', phrase], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}
