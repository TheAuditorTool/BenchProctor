# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields


class CancelProposals(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        parts = []
        for token in str(xml_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
        parser.feed(str(data).encode())
        text = ''.join(element.text or '' for _event, element in parser.read_events())
        return jsonify({'text': text}), 200
