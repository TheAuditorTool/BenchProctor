# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from pydantic import create_model


class HoldTeams(MethodView):
    def post(self):
        posting = (request.get_json(silent=True) or {}).get('payload', '')
        posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
        entry_panel = {'value': '', 'mode': 'plain'} | {'value': posting}
        data = entry_panel['value']
        data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return jsonify({"result": "success"})
