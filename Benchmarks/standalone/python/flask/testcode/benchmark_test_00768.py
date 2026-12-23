# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields


bp = Blueprint("confirm_partners", __name__)


@bp.post("/partners/confirm")
def confirm_partners():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    requested = request.args.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
    detail = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(xml_value).encode(), detail)
    return jsonify({"result": "success", "widgets": requested})
