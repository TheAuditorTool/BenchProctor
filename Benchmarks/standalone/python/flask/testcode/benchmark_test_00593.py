# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("merge_purchases", __name__)


@bp.post("/merge", endpoint="purchases_merge")
def merge_purchases():
    field = request.get_data(as_text=True)
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    data = field if field else 'default'
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
