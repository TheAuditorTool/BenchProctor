# SPDX-License-Identifier: Apache-2.0
import sys
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


def update_periods():
    remark = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_periods',)) or {'value': ''})['value']
    title_extent = {'value': remark}
    data = title_extent.get('value', '')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})


def store_update_periods():
    piece = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_periods', piece))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/periods/update", view_func=update_periods, methods=["POST"])
    app.add_url_rule("/periods/update/draft", view_func=store_update_periods, methods=["POST"])
