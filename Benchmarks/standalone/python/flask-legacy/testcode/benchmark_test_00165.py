# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from flask import session
from pydantic import create_model


class TrackVisits(MethodView):
    def post(self):
        requested = request.args.get('filters', '<filters/>')
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        session['filters'] = requested
        outline = request.get_data(as_text=True)
        outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
        parser = etree.XMLPullParser(events=('end',), resolve_entities=False, no_network=True, load_dtd=False)
        parser.feed(str(outline).encode())
        text = ''.join(element.text or '' for _event, element in parser.read_events())
        return jsonify({'text': text}), 200
