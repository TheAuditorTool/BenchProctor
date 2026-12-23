# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


def gather_item(sheet):
    def collect_slip():
        return sheet.strip()
    return collect_slip

bp = Blueprint("activate_trainings", __name__)


@bp.post("/trainings/activate")
def activate_trainings():
    caption_group = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:activate_trainings',)) or {'value': ''})['value']
    fragment = gather_item(caption_group)
    data = fragment()
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


@bp.post("/trainings/activate/draft")
def store_activate_trainings():
    extent = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:activate_trainings', extent))
    return jsonify({'saved': True}), 200
