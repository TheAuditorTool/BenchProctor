# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from pydantic import create_model


class ListFleets(MethodView):
    def post(self):
        element = request.authorization.username if request.authorization else ''
        element = create_model('_RequestModel', value=(str | None, None))(value=element).value
        data = str(element).replace('\x00', '')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return jsonify({"result": "success"})
