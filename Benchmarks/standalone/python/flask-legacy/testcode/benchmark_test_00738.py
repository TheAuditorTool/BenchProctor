# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


bp = Blueprint("reconcile_pickups", __name__)


@bp.post("/pickups/reconcile")
def reconcile_pickups():
    excerpt = (request.get_json(silent=True) or {}).get('payload', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success"})
