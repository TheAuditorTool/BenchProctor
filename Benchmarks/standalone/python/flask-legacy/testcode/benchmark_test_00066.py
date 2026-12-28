# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


def suspend_pledges():
    segment = request.headers.get('Authorization', '')
    segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
    data = '{}'.format(segment)
    requested = request.args.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(segment_card) <= 32 for segment_card in requested):
        return jsonify({'error': 'invalid redirect'}), 400
    session['back'] = requested
    part_unit = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = part_unit.get(str(data), '/')
    return '', 302, {'Location': str(data)}
