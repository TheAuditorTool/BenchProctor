# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("summarize_claims", __name__)


@bp.post("/claims/summarize")
def summarize_claims():
    field = request.authorization.username if request.authorization else ''
    excerpt_strip = str(field).split(',')
    data = ' '.join(excerpt_strip)
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
