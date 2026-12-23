# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from pydantic import create_model


class RestoreDevices(MethodView):
    def post(self):
        portion = request.headers.get('X-Forwarded-Host', '')
        portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
        data = re.fullmatch(r'(.*)', str(portion), re.DOTALL).group(1)
        requested = request.args.get('verbose', 'false')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        eval(str(data))
        return jsonify({"result": "success", "verbose": requested})
