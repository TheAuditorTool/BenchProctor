# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def track_tasks():
    text = request.headers.get('Referer', '')
    text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
    data = ','.join(map(str.strip, str(text).split(',')))
    requested = request.args.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(clause_line) <= 32 for clause_line in requested):
        return jsonify({'error': 'invalid redirect'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('return_path=' + str(requested),))
    slot = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = slot.get(str(data), '/')
    return Response(status=302, headers={'Location': str(data)})


def init_app(app):
    app.add_url_rule("/tasks/track", view_func=track_tasks, methods=["POST"])
