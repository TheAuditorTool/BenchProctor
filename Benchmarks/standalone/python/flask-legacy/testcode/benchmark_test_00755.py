# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import html
from flask import request, jsonify
from pydantic import create_model


class SummarizeAddresses(MethodView):
    def post(self):
        heading = request.form.get('field', '')
        heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
        strip_group = []
        for cell in str(heading).split(','):
            strip_group.append(cell.strip())
        data = ','.join(strip_group)
        if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(item) <= 32 for item in data):
            return jsonify({'error': 'invalid redirect'}), 400
        page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return page, 200, {'Content-Type': 'text/html'}
