# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import io
from marshmallow import Schema, fields


def plan_categories():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
    buffer = io.StringIO()
    buffer.write(str(forwarded_ip))
    data = buffer.getvalue()
    digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
