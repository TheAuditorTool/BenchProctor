# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


@dataclass
class DocketLot:
    payload: str
    content_type: str = 'text/plain'

def transfer_courses():
    cell = request.headers.get('Accept', '')
    cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
    extent_slip = DocketLot(payload=cell)
    data = extent_slip.payload
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if result is None:
        return jsonify({'error': 'not found'}), 404
    value = result['name']
    return jsonify({'name': str(value)}), 200
