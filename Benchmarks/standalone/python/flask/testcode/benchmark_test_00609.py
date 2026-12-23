# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import current_app
import re
from flask import request, jsonify


class ShowArticles(MethodView):
    def post(self):
        panel = request.headers.get('X-Forwarded-For', '')
        excerpt_strip = 'json' if str(panel).lstrip().startswith('{') else 'text'
        match excerpt_strip:
            case 'json':
                data = str(panel).strip()
            case _:
                data = str(panel)
        if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        current_app.config['ACTIVE_TENANT'] = str(data)
        return jsonify({"result": "success"})
