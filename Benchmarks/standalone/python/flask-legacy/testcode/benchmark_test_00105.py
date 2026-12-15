# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("tally_itineraries", __name__)


@bp.post("/itineraries/tally")
def tally_itineraries():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = xml_value if xml_value else 'default'
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})
