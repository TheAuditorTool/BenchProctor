# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
import jsonschema
from flask import request, jsonify
import json
from marshmallow import Schema, fields, validate, ValidationError


bp = Blueprint("reschedule_leads", __name__)


@bp.post("/leads/reschedule")
def reschedule_leads():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    try:
        data = json.loads(auth_header).get('value', auth_header)
    except (json.JSONDecodeError, AttributeError):
        data = auth_header
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = data
    flash(str(processed), 'notice')
    return jsonify({'queued': True}), 200
