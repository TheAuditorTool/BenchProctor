# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields


def lock_trips():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = '%s' % str(raw_body)
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return jsonify({'error': 'invalid redirect'}), 400
    processed = target
    return '', 200, {'Refresh': '0; url=' + str(processed)}


def init_app(app):
    app.add_url_rule("/trips/lock", view_func=lock_trips, methods=["POST"])
