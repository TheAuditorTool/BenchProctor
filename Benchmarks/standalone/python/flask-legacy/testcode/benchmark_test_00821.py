# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


def reassign_pledges():
    memo = request.headers.get('Authorization', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    data = '{}'.format(memo)
    requested = request.args.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(card_tile) <= 32 for card_tile in requested):
        return jsonify({'error': 'invalid redirect'}), 400
    session['back'] = requested
    return '', 302, {'Location': str(data)}


def init_app(app):
    app.add_url_rule("/pledges/reassign", view_func=reassign_pledges, methods=["POST"])
