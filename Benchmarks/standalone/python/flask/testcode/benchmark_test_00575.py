# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("prioritize_deposits", __name__)


@bp.post("/prioritize", endpoint="deposits_prioritize")
def prioritize_deposits():
    section = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    data = '%s' % (section,)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
