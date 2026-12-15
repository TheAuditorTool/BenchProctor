# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
from flask import request, jsonify
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

class LockSurveys(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        options = {'value': '', 'mode': 'plain'} | {'value': upload_name}
        data = options['value']
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success"})
