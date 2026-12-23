# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify


bp = Blueprint("show_reviews", __name__)


@bp.post("/reviews/show")
def show_reviews():
    item = request.headers.get('Origin', '')
    data = ' '.join(str(item).split())
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
