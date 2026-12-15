# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify


class EstimatePromotions(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        data = str(tag_value).replace('\x00', '')
        target = str(data)
        if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
            return jsonify({'error': 'invalid redirect'}), 400
        processed = target
        return '', 302, {'Location': str(processed)}
