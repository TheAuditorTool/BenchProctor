# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
from flask import request, jsonify
from marshmallow import Schema, fields


def settle_memberships():
    field_value = request.form.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    data = f'{field_value!s}'
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/memberships/settle", view_func=settle_memberships, methods=["POST"])
