# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


logging.basicConfig(level=logging.INFO)

bp = Blueprint("assign_fleets", __name__)


@bp.post("/fleets/assign")
def assign_fleets():
    notice = request.form.get('multipart_field', '')
    if notice:
        data = notice
    else:
        data = ''
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
