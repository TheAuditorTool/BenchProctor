# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify
from pydantic import create_model


class PauseVenues(MethodView):
    def post(self):
        caption = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
        parts = str(caption).split(',')
        data = ' '.join(parts)
        row_part = yaml.safe_load(data)
        return jsonify({'parsed': str(row_part)}), 200
