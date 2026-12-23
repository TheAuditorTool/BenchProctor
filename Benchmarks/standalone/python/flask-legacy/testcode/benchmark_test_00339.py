# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import current_app
from flask import request, jsonify


class TrackGuests(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        compose_stack = lambda draft: draft.strip()
        data = compose_stack(field_value)
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        current_app.config['ACTIVE_TENANT'] = str(data)
        return jsonify({"result": "success"})
