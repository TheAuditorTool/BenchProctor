# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import base64
import pickle
import jsonschema


def price_tours():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = str(json_value).replace('\x00', '')
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/tours/price", view_func=price_tours, methods=["POST"])
