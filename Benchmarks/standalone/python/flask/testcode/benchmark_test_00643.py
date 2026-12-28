# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def split_inspections():
    record = (request.form.getlist('tags') or [''])[0]
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    field_record = {'value': record}
    data = field_record.get('value', '')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
