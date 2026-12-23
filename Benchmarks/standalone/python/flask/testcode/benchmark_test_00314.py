# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("pause_teams", __name__)


@bp.post("/teams/pause")
def pause_teams():
    requested = request.args.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(section) <= 32 for section in requested):
        return jsonify({'error': 'invalid redirect'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('return_path=' + str(requested),))
    passage_extent = request.get_data(as_text=True)
    passage_extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage_extent})['value']
    data = '%s' % str(passage_extent)
    portion = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = portion.get(str(data), '/')
    return '', 302, {'Location': str(data)}
