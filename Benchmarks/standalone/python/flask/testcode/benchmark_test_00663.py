# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import current_app
from flask import request, jsonify


class SettleAccounts(MethodView):
    def post(self):
        row = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        data = ','.join(map(str.strip, str(row).split(',')))
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        current_app.config['ACTIVE_TENANT'] = str(data)
        return jsonify({"result": "success"})
