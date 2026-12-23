# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import shutil
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


async def cancel_tours(request: Request):
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['sort'] = requested
    outline = (await request.body()).decode('utf-8')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    piece_field = {'value': outline}
    data = piece_field.get('value', '')
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True}
