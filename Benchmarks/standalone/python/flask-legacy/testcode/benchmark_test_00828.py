# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from pydantic import create_model


class ReconcileSegments(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
        data = '%s' % (origin_value,)
        settings = json.loads(str(data))
        tier = settings.get('plan', 'basic')
        return jsonify({'plan': str(tier)}), 200
