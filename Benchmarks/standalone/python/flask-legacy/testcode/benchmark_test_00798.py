# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("review_leads", __name__)


@bp.post("/review", endpoint="leads_review")
def review_leads():
    extent = (request.get_json(silent=True) or {}).get('payload', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = '%s' % str(extent)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
