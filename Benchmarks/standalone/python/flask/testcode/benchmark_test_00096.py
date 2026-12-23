# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("update_discounts", __name__)


@bp.post("/discounts/update")
def update_discounts():
    fragment = request.form.get('multipart_field', '')
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    header_b64, payload_b64, signature_b64 = str(fragment).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
