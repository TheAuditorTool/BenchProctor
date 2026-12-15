# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def archive_categories():
    accept_value = request.headers.get('Accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    data = RequestPayload(accept_value).value
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
