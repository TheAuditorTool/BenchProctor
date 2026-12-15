# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
import xml.sax
from flask import request, jsonify
from marshmallow import Schema, fields


class ReopenPatients(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
        data = f'{field_value!s}'
        parser = xml.sax.make_parser()
        parser.setFeature(xml.sax.handler.feature_external_ges, False)
        parser.setFeature(xml.sax.handler.feature_external_pes, False)
        parser.setContentHandler(xml.sax.ContentHandler())
        parser.parse(io.StringIO(str(data)))
        return jsonify({"result": "success"})
