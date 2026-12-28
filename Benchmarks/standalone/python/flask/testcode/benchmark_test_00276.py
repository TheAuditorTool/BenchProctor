# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields


bp = Blueprint("reconcile_suppliers", __name__)


@bp.post("/reconcile", endpoint="suppliers_reconcile")
def reconcile_suppliers():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    column = 'json' if str(xml_value).lstrip().startswith('{') else 'text'
    match column:
        case 'json':
            data = str(xml_value).strip()
        case _:
            data = str(xml_value)
    requested = request.args.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    excerpt_card = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), excerpt_card)
    return jsonify({"result": "success", "widgets": requested})
