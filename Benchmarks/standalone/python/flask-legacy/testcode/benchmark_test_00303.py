# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


def batch_leads():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    excerpt = {'value': '', 'mode': 'plain'} | {'value': user_id}
    data = excerpt['value']
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%~\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
