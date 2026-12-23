# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from marshmallow import Schema, fields


def activate_portfolios():
    sentence = request.headers.get('User-Agent', '')
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    combine_record = lambda snapshot_stack: snapshot_stack.strip()
    data = combine_record(sentence)
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
