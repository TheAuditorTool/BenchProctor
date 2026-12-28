# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jwt
from marshmallow import Schema, fields


def cancel_departments():
    quote = request.headers.get('Accept', '')
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    slot_page = 'json' if str(quote).lstrip().startswith('{') else 'text'
    match slot_page:
        case 'json':
            data = str(quote).strip()
        case _:
            data = str(quote)
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
