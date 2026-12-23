# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("transfer_enrollments", __name__)


@bp.post("/enrollments/transfer")
def transfer_enrollments():
    page = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    summary_field = list(str(page).split(','))
    fragment = []
    while summary_field:
        fragment.append(summary_field.pop(0).strip())
    data = ','.join(fragment)
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
