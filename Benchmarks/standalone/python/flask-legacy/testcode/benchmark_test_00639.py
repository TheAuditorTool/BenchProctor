# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("confirm_benefits", __name__)


@bp.post("/benefits/confirm")
def confirm_benefits():
    topic = request.headers.get('Authorization', '')
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    snapshot_sheet = 'json' if str(topic).lstrip().startswith('{') else 'text'
    match snapshot_sheet:
        case 'json':
            data = str(topic).strip()
        case _:
            data = str(topic)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1) if match else ''
    return jsonify({'domain': domain}), 200
