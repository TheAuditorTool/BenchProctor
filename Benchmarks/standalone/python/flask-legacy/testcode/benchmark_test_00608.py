# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jwt
from marshmallow import Schema, fields


bp = Blueprint("review_kits", __name__)


@bp.post("/review", endpoint="kits_review")
def review_kits():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = json.loads(raw_body).get('value', '')
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
