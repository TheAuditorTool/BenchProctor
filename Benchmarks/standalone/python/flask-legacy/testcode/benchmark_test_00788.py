# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("create_periods", __name__)


@bp.post("/periods/create")
def create_periods():
    summary = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(summary), re.DOTALL).group(1)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
