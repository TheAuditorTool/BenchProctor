# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
import sys
import json
import jsonschema


async def notify_forecasts(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = ' '.join(str(nested_value).split())
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
