# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify
from pydantic import create_model


class RankPartners(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        def rework_row(item):
            yield item
        data = next(rework_row(raw_body))
        requested = request.args.get('channel', 'stable')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
        resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
        return resp
