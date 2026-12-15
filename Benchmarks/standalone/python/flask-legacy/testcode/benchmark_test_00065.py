# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify


class PauseFleets(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        data, _sep, _rest = str(multipart_value).partition('\x00')
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return jsonify({"result": "success"})
