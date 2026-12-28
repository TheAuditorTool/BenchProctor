# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from pydantic import create_model


class ResumePayments(MethodView):
    def post(self):
        requested = request.args.get('archived', '')
        if requested:
            requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        portion = request.headers.get('X-Forwarded-Host', '')
        portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
        data = portion if portion else 'default'
        eval(str(data))
        return jsonify({"result": "success", "archived": requested})
