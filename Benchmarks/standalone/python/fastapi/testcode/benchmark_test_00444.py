# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


async def price_categories(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    strip_value = lambda v: v.strip()
    data = strip_value(upload_name)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = data
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return {"updated": True, "page": page}
