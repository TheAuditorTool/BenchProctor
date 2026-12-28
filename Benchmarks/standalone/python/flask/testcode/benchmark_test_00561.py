# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import re


def extend_installments():
    fragment = request.headers.get('Accept', '')
    data = re.fullmatch(r'(.*)', str(fragment), re.DOTALL).group(1)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/installments/extend", view_func=extend_installments, methods=["POST"])
