# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import Blueprint, request, jsonify
import io
from marshmallow import Schema, fields


bp = Blueprint("tally_installments", __name__)


@bp.post("/installments/tally")
def tally_installments():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    buffer = io.StringIO()
    buffer.write(str(multipart_value))
    data = buffer.getvalue()
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
