# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import request, jsonify
import re


def reopen_contacts():
    xml_value = request.get_data(as_text=True)
    data = re.fullmatch(r'(.*)', str(xml_value), re.DOTALL).group(1)
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
