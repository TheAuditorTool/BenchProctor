# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
from flask import Blueprint, request, jsonify
from lxml import etree
from marshmallow import Schema, fields


bp = Blueprint("rate_claims", __name__)


@bp.post("/rate", endpoint="claims_rate")
def rate_claims():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = '%s' % str(xml_value)
    requested = request.args.get('columns', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success", "columns": requested})
