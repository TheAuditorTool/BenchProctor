# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
from pydantic import create_model


class UpdateRatings(MethodView):
    def post(self):
        tile = request.args.get('id', '')
        tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
        data = str(tile).replace('\x00', '')
        session['data'] = str(data)
        return jsonify({"result": "success"})
