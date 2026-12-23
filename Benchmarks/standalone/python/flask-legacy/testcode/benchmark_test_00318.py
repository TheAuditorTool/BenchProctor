# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import current_app
import re
from flask import request, jsonify


class CancelSubscriptions(MethodView):
    def post(self):
        requested = request.args.get('view', 'default')
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        field_value = request.form.get('field', '')
        data = str(field_value).replace('\x00', '')
        current_app.config['ACTIVE_TENANT'] = str(data)
        return jsonify({"result": "success", "view": requested})
