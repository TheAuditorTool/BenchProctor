# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
import jsonschema


def settle_plans():
    posting = request.form.get('multipart_field', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = f'{posting!s}'
    phrase_row = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = phrase_row.get(str(data), 'https://status.pycdn.io/health')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
