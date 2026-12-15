# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from lxml import etree
import io
from marshmallow import Schema, fields


bp = Blueprint("submit_contacts", __name__)


@bp.post("/submit", endpoint="contacts_submit")
def submit_contacts():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    buffer = io.StringIO()
    buffer.write(str(xml_value))
    data = buffer.getvalue()
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), _parser)
    return jsonify({"result": "success"})
