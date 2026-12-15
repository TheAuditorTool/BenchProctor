# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from flask import request, jsonify
import re


class ReserveTours(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        def normalize(value):
            return value.strip()
        data = normalize(accept_value)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        page = io.StringIO()
        page.writelines(['<main>', '<div>' + str(processed) + '</div>', '</main>'])
        return page.getvalue(), 200, {'Content-Type': 'text/html'}
