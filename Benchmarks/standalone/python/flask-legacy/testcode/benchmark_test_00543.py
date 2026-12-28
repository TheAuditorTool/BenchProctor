# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("transfer_kits", __name__)


@bp.post("/transfer", endpoint="kits_transfer")
def transfer_kits():
    column = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(column), re.DOTALL).group(1)
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
