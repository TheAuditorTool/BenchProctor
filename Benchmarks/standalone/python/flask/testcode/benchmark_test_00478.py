# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import request, jsonify


def extend_suppliers():
    block = (request.get_json(silent=True) or {}).get('payload', '')
    data = '{}'.format(block)
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
