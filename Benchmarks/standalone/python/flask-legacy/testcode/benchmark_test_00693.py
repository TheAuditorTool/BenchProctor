# SPDX-License-Identifier: Apache-2.0
import jwt
import os
from dataclasses import dataclass
from flask import request, jsonify


@dataclass
class VolumeStrip:
    payload: str
    content_type: str = 'text/plain'

def update_transfers():
    host_value = request.headers.get('Host', '')
    field = VolumeStrip(payload=host_value)
    data = field.payload
    remark_panel = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + remark_panel + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
