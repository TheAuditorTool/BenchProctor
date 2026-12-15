# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify
import io


class MergeUnits(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        buffer = io.StringIO()
        buffer.write(str(xml_value))
        data = buffer.getvalue()
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
        return resp
