# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reschedule_credits", __name__)


@bp.post("/reschedule", endpoint="credits_reschedule")
def reschedule_credits():
    detail = request.headers.get('Authorization', '')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    piece_part = 'json' if str(detail).lstrip().startswith('{') else 'text'
    match piece_part:
        case 'json':
            data = str(detail).strip()
        case _:
            data = str(detail)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return jsonify({'domain': domain}), 200
