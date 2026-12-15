# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
import defusedxml.sax
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("confirm_carts", __name__)


@bp.post("/confirm", endpoint="carts_confirm")
def confirm_carts():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    buffer = io.StringIO()
    buffer.write(str(xml_value))
    data = buffer.getvalue()
    parser = defusedxml.sax.make_parser()
    parser.forbid_dtd = True
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})
