# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model
from app_runtime import db


async def price_reviews(request: Request):
    card = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    match {'value': card}:
        case {'value': data}:
            pass
    requested = request.query_params.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    request.session['scope'] = requested
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
