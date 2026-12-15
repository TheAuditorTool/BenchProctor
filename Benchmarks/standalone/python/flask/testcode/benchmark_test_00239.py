# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import lxml.html
from flask import request


class ReviewPrices(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        def normalize(value):
            return value.strip()
        data = normalize(accept_value)
        fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
        return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
