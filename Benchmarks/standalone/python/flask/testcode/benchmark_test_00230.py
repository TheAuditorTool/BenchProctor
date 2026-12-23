# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import jsonschema
from flask import request, jsonify
import json


def reschedule_channels():
    block = request.files['upload'].filename
    try:
        data = json.loads(block).get('value', block)
    except (json.JSONDecodeError, AttributeError):
        data = block
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/channels/reschedule", view_func=reschedule_channels, methods=["POST"])
