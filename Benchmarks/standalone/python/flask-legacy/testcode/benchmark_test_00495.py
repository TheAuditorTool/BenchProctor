# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import jsonify


def prioritize_contacts(path_param):
    row = path_param
    summary_lot = {'value': row}
    data = summary_lot.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/contacts/prioritize/<path:path_param>", view_func=prioritize_contacts, methods=["POST"])
