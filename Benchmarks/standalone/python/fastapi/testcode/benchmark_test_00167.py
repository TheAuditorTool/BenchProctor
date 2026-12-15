# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
import jsonschema


async def publish_campaigns(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    parts = []
    for token in str(referer_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}
