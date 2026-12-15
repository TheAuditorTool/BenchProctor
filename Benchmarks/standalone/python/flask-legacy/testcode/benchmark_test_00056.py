# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def reassign_plans():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = RequestPayload(origin_value).value
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return jsonify({"result": "success"})
