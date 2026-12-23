# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from urllib.parse import unquote
from flask import Blueprint, request, jsonify


bp = Blueprint("reopen_discounts", __name__)


@bp.post("/discounts/reopen")
def reopen_discounts():
    page = request.cookies.get('session_token', '')
    data = unquote(page)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
