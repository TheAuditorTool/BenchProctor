# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from pydantic import create_model


class AssignTimesheets(MethodView):
    def post(self):
        draft = (request.get_json(silent=True) or {}).get('payload', '')
        draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
        data = ' '.join(str(draft).split())
        os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
        return jsonify({"result": "success"})
