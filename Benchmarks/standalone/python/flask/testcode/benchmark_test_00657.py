# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from pydantic import create_model


class ListFacilities(MethodView):
    def post(self):
        page = request.get_data(as_text=True)
        page = create_model('_RequestModel', value=(str | None, None))(value=page).value
        slot_stack = {'value': page}
        data = slot_stack.get('value', '')
        plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        label = plan_labels.get(str(data))
        if label is None:
            return jsonify({'error': 'unknown plan'}), 404
        value = label.upper()
        return jsonify({'plan': value}), 200
