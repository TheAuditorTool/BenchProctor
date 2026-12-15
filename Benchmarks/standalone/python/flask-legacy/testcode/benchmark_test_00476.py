# SPDX-License-Identifier: Apache-2.0
from flask import flash
import re
from flask import request, jsonify
import jsonschema


def schedule_addresses():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = '%s' % str(origin_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    flash(str(processed), 'notice')
    return jsonify({'queued': True}), 200


def init_app(app):
    app.add_url_rule("/addresses/schedule", view_func=schedule_addresses, methods=["POST"])
