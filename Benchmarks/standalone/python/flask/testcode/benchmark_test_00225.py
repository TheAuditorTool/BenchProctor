# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify


class RateTrainings(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        parts = str(referer_value).split(',')
        data = ' '.join(parts)
        match = re.match(r'^[^@]+@([^@]+)$', str(data))
        if match is not None:
            domain = match.group(1)
            return jsonify({'domain': domain}), 200
        else:
            return jsonify({'error': 'not an email address'}), 400
        return jsonify({"result": "success"})
