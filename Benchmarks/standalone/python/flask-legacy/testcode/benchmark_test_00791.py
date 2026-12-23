# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify


bp = Blueprint("assign_quotes", __name__)


@bp.post("/assign", endpoint="quotes_assign")
def assign_quotes():
    excerpt = request.cookies.get('session_token', '')
    data = excerpt if excerpt else 'default'
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
