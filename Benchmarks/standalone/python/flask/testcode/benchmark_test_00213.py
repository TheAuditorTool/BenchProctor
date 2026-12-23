# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema
from app_runtime import db


def batch_devices():
    passage = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    data = '%s' % str(passage)
    block_line = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = block_line['name']
    return jsonify({'name': str(value)}), 200


def init_app(app):
    app.add_url_rule("/devices/batch", view_func=batch_devices, methods=["POST"])
