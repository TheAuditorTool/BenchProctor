# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
import jsonschema
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


async def schedule_lots(request: Request):
    fragment = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    match {'value': fragment}:
        case {'value': data}:
            pass
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
