# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("schedule_invoices", __name__)


@bp.post("/invoices/schedule")
def schedule_invoices():
    block = request.headers.get('Origin', '')
    data = ','.join(map(str.strip, str(block).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
