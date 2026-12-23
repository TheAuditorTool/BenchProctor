# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model
from app_runtime import db


logging.basicConfig(level=logging.INFO)

bp = Blueprint("prioritize_returns", __name__)


@bp.post("/returns/prioritize")
def prioritize_returns():
    section = (request.get_json(silent=True) or {}).get('payload', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    if section:
        data = section
    else:
        data = ''
    requested = request.args.get('limit', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('limit=' + str(requested),))
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
