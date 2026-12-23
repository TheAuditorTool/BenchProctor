# SPDX-License-Identifier: Apache-2.0
from flask import session
import jsonschema
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


def restore_quotes():
    requested = request.args.get('per_page', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('per_page=' + str(requested),))
    quote = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    data = str(quote).replace('\x00', '')
    session.update({'data': str(data)})
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/quotes/restore", view_func=restore_quotes, methods=["POST"])
