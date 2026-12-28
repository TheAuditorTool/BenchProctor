# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import io
from marshmallow import Schema, fields


bp = Blueprint("review_discounts", __name__)


@bp.post("/review", endpoint="discounts_review")
def review_discounts():
    portion = request.headers.get('Authorization', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    buffer = io.StringIO()
    buffer.write(str(portion))
    data = buffer.getvalue()
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(segment_card) <= 32 for segment_card in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return '', 302, {'Location': str(data)}
