# SPDX-License-Identifier: Apache-2.0
from flask import session
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def publish_facilities():
    draft = request.headers.get('Host', '')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    data = draft if draft else 'default'
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success"})
