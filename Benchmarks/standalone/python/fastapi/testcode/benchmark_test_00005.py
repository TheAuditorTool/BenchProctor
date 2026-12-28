# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from urllib.parse import unquote
import subprocess
import jsonschema


async def activate_locations(request: Request):
    paragraph = request.headers.get('referer', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    data = unquote(paragraph)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True}
