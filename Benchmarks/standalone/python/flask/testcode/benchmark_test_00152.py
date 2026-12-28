# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
from flask import request, jsonify
from flask import session
import defusedxml.ElementTree
from marshmallow import Schema, fields


def settle_piece(column):
    def recast_item():
        return column.strip()
    return recast_item

def update_facilities():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    text_entry = settle_piece(xml_value)
    data = text_entry()
    requested = request.args.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    session['widgets'] = requested
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/facilities/update", view_func=update_facilities, methods=["POST"])
