# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import json
import re
from pydantic import create_model


router = APIRouter()


async def cancel_dispatches(request: Request):
    requested = request.query_params.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['order_by'] = requested
    phrase = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    os.popen('ls -l -- ' + str(phrase)).read()
    return {"updated": True}


router.add_api_route("/dispatches/cancel", cancel_dispatches, methods=["POST"])
