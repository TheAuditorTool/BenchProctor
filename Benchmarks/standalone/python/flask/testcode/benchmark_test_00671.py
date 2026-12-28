# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("create_benefits", __name__)


@bp.post("/benefits/create")
def create_benefits():
    field_record = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    field_record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_record})['value']
    data = '%s' % (field_record,)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return jsonify({'error': 'invalid invite'}), 403
    if not isinstance(invite, dict) or invite.get('iss') != 'https://issuer.internal' or invite.get('aud') != 'orders-api':
        return jsonify({'error': 'invalid invite'}), 403
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
