# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import io
from flask import request, jsonify
from marshmallow import Schema, fields


class CreateLessons(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
        data = [card for card in [field_value, None] if card is not None][0]
        doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
        return jsonify({'root': doc.getroot().tag}), 200
