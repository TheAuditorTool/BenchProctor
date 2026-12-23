# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
import jsonschema


async def summarize_rewards(request: Request):
    title = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    data = '{}'.format(title)
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True}
