# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import jsonschema


def pin_receipts():
    title = request.headers.get('Origin', '')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    data = '%s' % str(title)
    digest = hashlib.new('sha256', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/receipts/pin", view_func=pin_receipts, methods=["POST"])
