# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model
from app_runtime import db


logging.basicConfig(level=logging.INFO)

bp = Blueprint("list_seasons", __name__)


@bp.post("/list", endpoint="seasons_list")
def list_seasons():
    quote = (request.get_json(silent=True) or {}).get('payload', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    if quote:
        data = quote
    else:
        data = ''
    requested = request.args.get('limit', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('limit=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
