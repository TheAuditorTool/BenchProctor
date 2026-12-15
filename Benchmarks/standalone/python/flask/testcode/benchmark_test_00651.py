# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
from flask import request, jsonify


class PlanRegistrations(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        data = '%s' % str(tag_value)
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success"})
