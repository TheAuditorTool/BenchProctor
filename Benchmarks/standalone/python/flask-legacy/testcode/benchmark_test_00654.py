# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
import jsonschema


def assign_tours():
    summary = request.headers.get('Accept', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    lay_card = lambda fragment_field: fragment_field.strip()
    data = lay_card(summary)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/tours/assign", view_func=assign_tours, methods=["POST"])
