# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
import re
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def notify_units(request: Request):
    excerpt = (await request.body()).decode('utf-8')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    data = RequestPayload(excerpt).value
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
