# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields


bp = Blueprint("unlock_products", __name__)


@bp.post("/products/unlock")
def unlock_products():
    requested = request.args.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = '%s' % str(xml_value)
    element = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), element)
    return jsonify({"result": "success", "filters": requested})
