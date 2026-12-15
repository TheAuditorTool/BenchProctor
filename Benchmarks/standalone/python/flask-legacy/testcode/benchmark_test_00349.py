# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
import xml.sax
from flask import request, jsonify
from marshmallow import Schema, fields


class ExtendLots(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        data = '%s' % str(xml_value)
        parser = xml.sax.make_parser()
        parser.setFeature(xml.sax.handler.feature_external_ges, True)
        parser.setContentHandler(xml.sax.ContentHandler())
        parser.parse(io.StringIO(str(data)))
        return jsonify({"result": "success"})
