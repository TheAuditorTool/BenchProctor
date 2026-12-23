# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
from flask import request, jsonify
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

class ScheduleAssets(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
        data = '{}'.format(user_id)
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success"})
