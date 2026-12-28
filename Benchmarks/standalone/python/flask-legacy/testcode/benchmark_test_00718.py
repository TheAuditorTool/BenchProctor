# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import lxml.html
from flask import request, jsonify
import re


class SuspendPurchases(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        data = ' '.join(str(forwarded_ip).split())
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        sample = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
        return lxml.html.tostring(sample, encoding='unicode'), 200, {'Content-Type': 'text/html'}
