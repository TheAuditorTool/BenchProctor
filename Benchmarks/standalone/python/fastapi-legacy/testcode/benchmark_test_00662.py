# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
import jsonschema


async def pause_menus(request: Request, id: str):
    remark = id
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    data = [page_slip for page_slip in [remark, None] if page_slip is not None][0]
    requested = request.query_params.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['data'] = str(data)
    return {"updated": True, "theme": requested}
