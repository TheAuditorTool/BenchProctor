# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
from flask import request, jsonify
from marshmallow import Schema, fields


def resume_badges():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    parts = str(xml_value).split(',')
    data = ' '.join(parts)
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/badges/resume", view_func=resume_badges, methods=["POST"])
