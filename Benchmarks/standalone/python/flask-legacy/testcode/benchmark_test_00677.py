# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import json
import jsonschema


def reopen_subscriptions():
    element = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    try:
        data = json.loads(element).get('value', element)
    except (json.JSONDecodeError, AttributeError):
        data = element
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return jsonify({'total_cents': int(total_cents)}), 200


def init_app(app):
    app.add_url_rule("/subscriptions/reopen", view_func=reopen_subscriptions, methods=["POST"])
