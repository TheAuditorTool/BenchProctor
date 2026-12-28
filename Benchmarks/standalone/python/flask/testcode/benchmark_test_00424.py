# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("reschedule_bookings", __name__)


@bp.post("/bookings/reschedule")
def reschedule_bookings():
    text = request.headers.get('Referer', '')
    text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
    data = ','.join(map(str.strip, str(text).split(',')))
    requested = request.args.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(section_card) <= 32 for section_card in requested):
        return jsonify({'error': 'invalid redirect'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('return_path=' + str(requested),))
    return Response(status=302, headers={'Location': str(data)})
