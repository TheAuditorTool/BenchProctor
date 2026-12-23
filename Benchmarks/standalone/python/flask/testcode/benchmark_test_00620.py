# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
import xml.sax
import defusedxml.sax
from flask import request, jsonify
from pydantic import create_model


class ListShifts(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        data = '%s' % (json_value,)
        parser = defusedxml.sax.make_parser()
        parser.setContentHandler(xml.sax.ContentHandler())
        parser.parse(io.StringIO(str(data)))
        return jsonify({"result": "success"})
