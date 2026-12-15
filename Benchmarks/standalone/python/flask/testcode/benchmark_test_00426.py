# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields


def show_terms():
    field_value = request.form.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(field_value)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/terms/show", view_func=show_terms, methods=["POST"])
