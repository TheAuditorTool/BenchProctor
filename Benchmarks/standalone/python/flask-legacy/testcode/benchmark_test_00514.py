# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from marshmallow import Schema, fields


bp = Blueprint("approve_deposits", __name__)


@bp.post("/approve", endpoint="deposits_approve")
def approve_deposits():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = xml_value if xml_value else 'default'
    parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return jsonify({'text': text}), 200
