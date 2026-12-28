# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import jsonschema


def publish_donations():
    sheet = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    try:
        data = json.loads(sheet).get('value', sheet)
    except (json.JSONDecodeError, AttributeError):
        data = sheet
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return jsonify({'name': name}), 200


def init_app(app):
    app.add_url_rule("/donations/publish", view_func=publish_donations, methods=["POST"])
