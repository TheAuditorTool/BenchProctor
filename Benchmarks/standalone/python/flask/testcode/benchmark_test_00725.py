# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("merge_discounts", __name__)


@bp.post("/merge", endpoint="discounts_merge")
def merge_discounts():
    listing = request.form.get('multipart_field', '')
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    if listing:
        data = listing
    else:
        data = ''
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
