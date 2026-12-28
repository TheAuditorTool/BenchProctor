# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
from flask import request, jsonify


class CancelBenefits(MethodView):
    def post(self):
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        def rework_field(cell):
            return cell.strip()
        data = rework_field(nested_value)
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success"})
