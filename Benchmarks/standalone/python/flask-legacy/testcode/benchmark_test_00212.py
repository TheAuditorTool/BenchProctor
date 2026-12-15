# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from pydantic import create_model


class ScheduleDonations(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
        fields = {'value': referer_value}
        data = fields.get('value', '')
        allowed = {'config.json', 'index.html', 'readme.md'}
        if data not in allowed:
            return jsonify({'error': 'forbidden'}), 403
        checked_path = '/var/app/data/' + data
        os.replace('/var/app/uploads/incoming.tmp', checked_path)
        return jsonify({"result": "success"})
