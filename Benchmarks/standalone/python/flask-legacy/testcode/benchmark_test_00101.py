# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


def unlock_donations():
    title = request.headers.get('Accept', '')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    compose_stack = lambda tile_page: tile_page.strip()
    data = compose_stack(title)
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/donations/unlock", view_func=unlock_donations, methods=["POST"])
