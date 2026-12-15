# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def batch_periods():
    host_value = request.headers.get('Host', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    data = str(host_value)[:1048576]
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1) if match else ''
    return jsonify({'domain': domain}), 200
