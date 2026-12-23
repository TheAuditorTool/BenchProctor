# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from lxml import etree
from marshmallow import Schema, fields


bp = Blueprint("finalize_balances", __name__)


@bp.post("/finalize", endpoint="balances_finalize")
def finalize_balances():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = ' '.join(str(xml_value).split())
    column = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), column)
    return jsonify({"result": "success"})
