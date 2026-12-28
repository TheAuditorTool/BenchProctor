# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("rate_vehicles", __name__)


@bp.post("/vehicles/rate")
def rate_vehicles():
    sentence = request.headers.get('X-Forwarded-Host', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = '%s' % str(sentence)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
