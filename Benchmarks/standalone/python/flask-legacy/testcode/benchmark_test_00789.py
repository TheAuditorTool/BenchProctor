# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
import defusedxml.ElementTree
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("pin_vouchers", __name__)


@bp.post("/pin", endpoint="vouchers_pin")
def pin_vouchers():
    requested = request.args.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    field_value = request.form.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    page = io.StringIO()
    page.write(str(field_value))
    data = page.getvalue()
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return jsonify({"result": "success", "filters": requested})
