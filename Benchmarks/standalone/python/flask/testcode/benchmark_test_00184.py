# SPDX-License-Identifier: Apache-2.0
from flask import session
import jsonschema
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def show_leases():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = RequestPayload(upload_text).value
    page = request.args.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = data
    session['data'] = str(processed)
    return jsonify({"result": "success", "page": page})


def init_app(app):
    app.add_url_rule("/leases/show", view_func=show_leases, methods=["POST"])
