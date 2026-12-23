# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import timeit
from flask import request, jsonify
from flask import session


class ActivateForecasts(MethodView):
    def post(self):
        block = request.args.get('id', '')
        slot_stack = {'value': block}
        data = slot_stack.get('value', '')
        requested = request.args.get('expand', '')
        if requested:
            requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
            session['expand'] = requested
        timeit.timeit(stmt=str(data), number=1)
        return jsonify({"result": "success"})
