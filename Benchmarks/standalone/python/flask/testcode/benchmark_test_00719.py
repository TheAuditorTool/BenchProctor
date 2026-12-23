# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
import json


bp = Blueprint("settle_customers", __name__)


@bp.post("/customers/settle")
def settle_customers():
    phrase = request.files['upload'].filename
    try:
        data = json.loads(phrase).get('value', phrase)
    except (json.JSONDecodeError, AttributeError):
        data = phrase
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
