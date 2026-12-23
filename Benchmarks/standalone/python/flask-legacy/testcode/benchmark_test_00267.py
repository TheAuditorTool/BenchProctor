# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields


def list_allocations():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    piece = {'value': '', 'mode': 'plain'} | {'value': user_id}
    data = piece['value']
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/allocations/list", view_func=list_allocations, methods=["POST"])
