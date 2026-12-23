# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
import xml.sax
from flask import request, jsonify
from pydantic import create_model


class TallyMenus(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        data = str(json_value)[:1048576]
        parser = xml.sax.make_parser()
        parser.setFeature(xml.sax.handler.feature_external_ges, True)
        parser.setContentHandler(xml.sax.ContentHandler())
        parser.parse(io.StringIO(str(data)))
        return jsonify({"result": "success"})
