# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
from pydantic import create_model


class ReopenParcels(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
        data = bytes.fromhex(user_id).decode('utf-8', 'ignore')
        data = str(data).replace("<script", "")
        resp = Response(mimetype='text/html')
        resp.stream.write('<div>' + str(data) + '</div>')
        return resp
