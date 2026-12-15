# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reserve_shifts", __name__)


@bp.post("/shifts/reserve")
def reserve_shifts():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': header_value})['value']
    data = ' '.join(str(header_value).split())
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return jsonify({'error': 'invalid redirect'}), 400
    processed = target
    return Response(status=302, headers={'Location': str(processed)})
