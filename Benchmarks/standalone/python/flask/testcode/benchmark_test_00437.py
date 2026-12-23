# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
from flask import request, jsonify
from flask import session
from lxml import etree
from pydantic import create_model


def assemble_strip(section):
    def collect_unit():
        return section.strip()
    return collect_unit

def assign_campaigns():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    panel_block = assemble_strip(raw_body)
    data = panel_block()
    requested = request.args.get('widgets', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        session['widgets'] = requested
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/campaigns/assign", view_func=assign_campaigns, methods=["POST"])
