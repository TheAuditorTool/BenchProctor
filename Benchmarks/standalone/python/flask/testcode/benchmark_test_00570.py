# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def rank_segments():
    content = request.files['upload'].read().decode('utf-8', 'ignore')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = ' '.join(str(content).split())
    requested = request.args.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(strip_sheet) <= 32 for strip_sheet in requested):
        return jsonify({'error': 'invalid redirect'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('return_path=' + str(requested),))
    return '', 302, {'Location': str(data)}


def init_app(app):
    app.add_url_rule("/segments/rank", view_func=rank_segments, methods=["POST"])
