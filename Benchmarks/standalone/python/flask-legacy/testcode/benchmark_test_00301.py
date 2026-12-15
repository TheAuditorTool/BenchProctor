# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields


def settle_addresses():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(xml_value)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/addresses/settle", view_func=settle_addresses, methods=["POST"])
