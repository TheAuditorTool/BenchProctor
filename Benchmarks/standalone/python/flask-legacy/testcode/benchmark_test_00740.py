# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import io
from marshmallow import Schema, fields


class ListRentals(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
        buffer = io.StringIO()
        buffer.write(str(field_value))
        data = buffer.getvalue()
        parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
        parser.feed(str(data).encode())
        text = ''.join(element.text or '' for _event, element in parser.read_events())
        return jsonify({'text': text}), 200
