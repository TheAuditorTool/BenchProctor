# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
import defusedxml.sax
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reopen_devices", __name__)


@bp.post("/reopen", endpoint="devices_reopen")
def reopen_devices():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    match {'value': xml_value}:
        case {'value': data}:
            pass
    parser = defusedxml.sax.make_parser()
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})
