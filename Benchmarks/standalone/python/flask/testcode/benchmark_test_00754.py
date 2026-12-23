# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("suspend_positions", __name__)


@bp.post("/suspend", endpoint="positions_suspend")
def suspend_positions():
    requested = request.args.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(portion) <= 32 for portion in requested):
        return jsonify({'error': 'invalid redirect'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('return_path=' + str(requested),))
    extent_panel = request.get_data(as_text=True)
    extent_panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent_panel})['value']
    data = '%s' % str(extent_panel)
    return '', 302, {'Location': str(data)}
