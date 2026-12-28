# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("duplicate_prescriptions", __name__)


@bp.post("/prescriptions/duplicate")
def duplicate_prescriptions():
    field = request.headers.get('X-Forwarded-Host', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = '%s' % str(field)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
