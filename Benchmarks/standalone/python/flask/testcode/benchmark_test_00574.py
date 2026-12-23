# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify


class DuplicatePickups(MethodView):
    def post(self):
        quote = request.headers.get('User-Agent', '')
        def values(item):
            yield item
        data = next(values(quote))
        requested = request.args.get('zoom', '1.0')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        eval(str(data))
        return jsonify({"result": "success", "zoom": requested})
