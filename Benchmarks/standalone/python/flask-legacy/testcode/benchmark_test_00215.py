# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import defusedxml.ElementTree
from marshmallow import Schema, fields


class SubmitCoupons(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
        def normalize(value):
            return value.strip()
        data = normalize(field_value)
        parser = defusedxml.ElementTree.DefusedXMLParser()
        parser.feed(str(data).encode())
        text = ''.join(element.text or '' for element in parser.close().iter())
        return jsonify({'text': text}), 200
