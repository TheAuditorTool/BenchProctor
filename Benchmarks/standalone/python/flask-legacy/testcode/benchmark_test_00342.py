# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
from flask import request, jsonify
from pydantic import create_model


class ConfirmTrips(MethodView):
    def post(self):
        title = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        title = create_model('_RequestModel', value=(str | None, None))(value=title).value
        data = '{}'.format(title)
        requested = request.args.get('zoom', '1.0')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success", "zoom": requested})
