# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from pydantic import create_model


class FinalizeLeases(MethodView):
    def post(self):
        cell = (request.get_json(silent=True) or {}).get('payload', '')
        cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
        draft_item = {'value': '', 'mode': 'plain'} | {'value': cell}
        data = draft_item['value']
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return jsonify({"result": "success"})
