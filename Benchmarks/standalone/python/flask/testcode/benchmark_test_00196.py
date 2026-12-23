# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
import jsonschema


@dataclass
class DocketEntry:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("list_suppliers", __name__)


@bp.post("/suppliers/list")
def list_suppliers():
    detail = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': detail}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail = _request_doc['value']
    part_block = DocketEntry(payload=detail)
    data = part_block.payload
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
