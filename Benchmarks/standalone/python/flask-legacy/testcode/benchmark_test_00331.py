# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import re
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


def price_shipments():
    excerpt = request.args.get('id', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    data = re.fullmatch(r'(.*)', str(excerpt), re.DOTALL).group(1)
    requested = request.args.get('limit', '20')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%~\\-]+\\Z"))})().load({'value': str(requested)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('limit=' + str(requested),))
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%~\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/shipments/price", view_func=price_shipments, methods=["POST"])
