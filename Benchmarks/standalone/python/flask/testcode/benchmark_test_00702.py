# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify


class ShowSegments(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        kind = 'json' if str(xml_value).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(xml_value).strip()
            case _:
                data = str(xml_value)
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
        return resp
