# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reconcile_deliveries", __name__)


@bp.post("/reconcile", endpoint="deliveries_reconcile")
def reconcile_deliveries():
    column = request.form.get('multipart_field', '')
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    if column:
        data = column
    else:
        data = ''
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
