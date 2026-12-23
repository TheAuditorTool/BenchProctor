# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
import jsonschema


class DossierBatch:
    def __init__(self, outline):
        self._raw = outline
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def detail_projects():
    memo_lot = request.headers.get('Referer', '')
    _request_doc = {'value': memo_lot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo_lot = _request_doc['value']
    data = DossierBatch(memo_lot).value
    part = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = part.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
