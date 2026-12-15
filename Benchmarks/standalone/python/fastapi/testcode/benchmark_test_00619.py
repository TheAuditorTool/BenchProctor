# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jsonschema
from fastapi.responses import JSONResponse


async def split_forecasts(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    def normalize(value):
        return value.strip()
    data = normalize(raw_body)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = data
    request.session['data'] = str(processed)
    return {"updated": True, "page": page}
