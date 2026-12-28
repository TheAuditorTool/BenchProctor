# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


async def notify_pledges(request: Request):
    paragraph = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = '{}'.format(paragraph)
    requested = request.query_params.get('tool', 'date')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True, "tool": requested}


router.add_api_route("/pledges/notify", notify_pledges, methods=["POST"])
