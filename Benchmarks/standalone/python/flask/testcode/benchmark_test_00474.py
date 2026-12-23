# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import re
from flask import request, jsonify
from marshmallow import Schema, fields


class CloseMenus(MethodView):
    def post(self):
        basic_user = request.authorization.username if request.authorization else ''
        basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
        column = str(basic_user).split(',')
        data = ' '.join(column)
        if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        subprocess.Popen('echo ' + str(data), shell=True).wait()
        return jsonify({"result": "success"})
