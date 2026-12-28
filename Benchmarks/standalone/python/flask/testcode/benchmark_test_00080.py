# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


def extend_kits():
    tile = request.form.get('field', '')
    data = '%s' % str(tile)
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/kits/extend", view_func=extend_kits, methods=["POST"])
