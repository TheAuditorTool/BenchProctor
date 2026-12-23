# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
import xml.sax
from flask import request, jsonify
from flask import session
from lxml import etree
from pydantic import create_model


def resolve_stack(section):
    def compose_record():
        return section.strip()
    return compose_record

class ScheduleKits(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        paragraph_group = resolve_stack(raw_body)
        data = paragraph_group()
        requested = request.args.get('widgets', '')
        if requested:
            requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
            session['widgets'] = requested
        parser = xml.sax.make_parser()
        parser.setFeature(xml.sax.handler.feature_external_ges, False)
        parser.setFeature(xml.sax.handler.feature_external_pes, False)
        parser.setContentHandler(xml.sax.ContentHandler())
        parser.parse(io.StringIO(str(data)))
        return jsonify({"result": "success"})
