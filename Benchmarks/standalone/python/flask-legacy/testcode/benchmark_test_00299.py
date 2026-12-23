# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
import jsonschema


def pause_loans():
    listing = request.headers.get('Origin', '')
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    if listing:
        data = listing
    else:
        data = ''
    documents = [doc for doc in yaml.safe_load_all(str(data))]
    return jsonify({'documents': len(documents)}), 200


def init_app(app):
    app.add_url_rule("/loans/pause", view_func=pause_loans, methods=["POST"])
