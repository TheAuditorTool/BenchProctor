# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import re


def assign_rewards():
    piece = request.cookies.get('session_token', '')
    data = piece if piece else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/rewards/assign", view_func=assign_rewards, methods=["POST"])
