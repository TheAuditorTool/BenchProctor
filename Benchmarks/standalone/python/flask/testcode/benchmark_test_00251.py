# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields


def show_facilities():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    sample = {'value': user_id}
    data = sample.get('value', '')
    section_leaf = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    subject = section_leaf.get(str(data))
    value = subject.upper()
    return jsonify({'plan': value}), 200
