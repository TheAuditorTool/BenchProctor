# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
import jsonschema


def unlock_categories():
    topic = request.headers.get('User-Agent', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    chunk_entry = 'json' if str(topic).lstrip().startswith('{') else 'text'
    match chunk_entry:
        case 'json':
            data = str(topic).strip()
        case _:
            data = str(topic)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is None:
        return jsonify({'error': 'not an email address'}), 400
    domain = match.group(1)
    return jsonify({'domain': domain}), 200


def init_app(app):
    app.add_url_rule("/categories/unlock", view_func=unlock_categories, methods=["POST"])
