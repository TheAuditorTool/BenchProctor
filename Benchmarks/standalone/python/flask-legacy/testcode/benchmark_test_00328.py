# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import flash
from flask import request, jsonify
import re


class SettlePledges(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        data = re.fullmatch(r'(.*)', str(accept_value), re.DOTALL).group(1)
        _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        processed = _coerced
        flash(str(processed), 'notice')
        return jsonify({'queued': True}), 200
