# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


async def merge_discounts(request: Request):
    requested = request.query_params.get('page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
        except jsonschema.ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
        request.session['page'] = requested
    excerpt = getattr((await request.form()).get('upload'), 'filename', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    card_entry = {'value': excerpt}
    data = card_entry.get('value', '')
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
