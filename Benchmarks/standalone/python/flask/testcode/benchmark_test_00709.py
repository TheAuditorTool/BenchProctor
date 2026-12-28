# SPDX-License-Identifier: Apache-2.0
from flask import session
import re
from flask import request, jsonify
import jsonschema


def schedule_appointments():
    chunk = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    data = ' '.join(str(chunk).split())
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/appointments/schedule", view_func=schedule_appointments, methods=["POST"])
