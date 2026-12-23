# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
import jsonschema


async def settle_visits(request: Request):
    phrase = request.query_params.get('id', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    parts = str(phrase).split(',')
    data = ' '.join(parts)
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
