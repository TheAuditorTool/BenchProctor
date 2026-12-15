# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("create_installments", __name__)


@bp.post("/installments/create")
def create_installments():
    referer_value = request.headers.get('Referer', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    data = ','.join(map(str.strip, str(referer_value).split(',')))
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
