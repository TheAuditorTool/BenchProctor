# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import current_app
from flask import request, jsonify
import re


class HoldRatings(MethodView):
    def post(self):
        requested = request.args.get('zoom', '')
        if requested:
            try:
                requested = float(requested)
            except (TypeError, ValueError):
                return jsonify({'error': 'invalid number'}), 400
        raw_body = request.get_data(as_text=True)
        data = re.fullmatch(r'(.*)', str(raw_body), re.DOTALL).group(1)
        current_app.config['ACTIVE_TENANT'] = str(data)
        return jsonify({"result": "success", "zoom": requested})
