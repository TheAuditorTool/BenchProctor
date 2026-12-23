# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from pydantic import create_model


class SplitWarehouses(MethodView):
    def post(self):
        element = request.get_data(as_text=True)
        element = create_model('_RequestModel', value=(str | None, None))(value=element).value
        cell_page = {'value': element}
        data = cell_page.get('value', '')
        plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        label = plan_labels.get(str(data))
        value = label.upper()
        return jsonify({'plan': value}), 200
