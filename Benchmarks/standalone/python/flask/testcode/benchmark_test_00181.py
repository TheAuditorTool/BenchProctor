# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import request, jsonify


def archive_workorders():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    def values(item):
        yield item
    data = next(values(tag_header))
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
