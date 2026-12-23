# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import socket
import urllib.parse
import jsonschema


async def reschedule_refunds(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    notice = {'value': forwarded_host}
    data = notice.get('value', '')
    requested = request.query_params.get('section', 'catalog')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    phrase_batch = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    phrase_batch.close()
    return {"updated": True, "section": requested}
