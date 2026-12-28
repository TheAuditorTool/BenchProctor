# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


bp = Blueprint("archive_carts", __name__)


@bp.post("/archive", endpoint="carts_archive")
def archive_carts():
    passage = request.headers.get('Accept', '')
    data = '%s' % (passage,)
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return jsonify({"result": "success"})
