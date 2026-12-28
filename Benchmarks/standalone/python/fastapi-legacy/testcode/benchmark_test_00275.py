# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
import sys
import jsonschema


async def plan_rewards(request: Request):
    outline = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    fragment_slip = str(outline).split(',')
    data = ' '.join(fragment_slip)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
