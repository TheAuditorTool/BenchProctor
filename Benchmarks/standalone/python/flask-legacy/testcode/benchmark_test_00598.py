# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("update_addresses", __name__)


@bp.post("/addresses/update")
def update_addresses():
    excerpt = (request.get_json(silent=True) or {}).get('payload', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    data = '%s' % str(excerpt)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
