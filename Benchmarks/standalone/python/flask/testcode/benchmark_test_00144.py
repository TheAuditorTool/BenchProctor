# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
import jsonschema


def duplicate_carts():
    row = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    data = f'{row!s}'
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as entry_row:
        entry_row.get('/health')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/carts/duplicate", view_func=duplicate_carts, methods=["POST"])
