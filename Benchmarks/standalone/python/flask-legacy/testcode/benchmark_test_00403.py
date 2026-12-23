# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import defusedxml.ElementTree
from marshmallow import Schema, fields


class RescheduleTimesheets(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        data = ' '.join(str(xml_value).split())
        defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
        return jsonify({"result": "success"})
