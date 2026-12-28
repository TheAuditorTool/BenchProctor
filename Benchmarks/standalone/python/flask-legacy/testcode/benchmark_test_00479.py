# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("duplicate_leads", __name__)


@bp.post("/duplicate", endpoint="leads_duplicate")
def duplicate_leads():
    excerpt = request.files['upload'].filename
    if excerpt:
        data = excerpt
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
