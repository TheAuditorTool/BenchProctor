# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


def rank_transfers():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    page = request.args.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(auth_header)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = auth_header
    os.popen('ls -l -- ' + str(processed)).read()
    return jsonify({"result": "success", "page": page})


def init_app(app):
    app.add_url_rule("/transfers/rank", view_func=rank_transfers, methods=["POST"])
