# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import lxml.html
import markdown
import bleach
from flask import request


class TransferForecasts(MethodView):
    def post(self):
        summary_line = request.headers.get('X-Forwarded-For', '')
        data = summary_line if summary_line else 'default'
        data = bleach.clean(markdown.markdown(data))
        fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
        return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
