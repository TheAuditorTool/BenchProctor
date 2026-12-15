# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from flask import request, jsonify
from marshmallow import Schema, fields


def split_benefits():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = str(xml_value).replace('\x00', '')
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return jsonify({'root': doc.getroot().tag}), 200


def init_app(app):
    app.add_url_rule("/benefits/split", view_func=split_benefits, methods=["POST"])
