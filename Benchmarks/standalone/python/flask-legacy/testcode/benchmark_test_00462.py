# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import jsonschema


def unlock_milestones():
    basic_user = request.authorization.username if request.authorization else ''
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    parts = str(basic_user).split(',')
    data = ' '.join(parts)
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return jsonify({'plan': str(tier)}), 200


def init_app(app):
    app.add_url_rule("/milestones/unlock", view_func=unlock_milestones, methods=["POST"])
