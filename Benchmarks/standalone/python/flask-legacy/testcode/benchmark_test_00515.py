# SPDX-License-Identifier: Apache-2.0
from flask import current_app
import re
from flask import request, jsonify
import jsonschema


def notify_positions():
    sample = request.headers.get('Origin', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    data = str(sample).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/positions/notify", view_func=notify_positions, methods=["POST"])
