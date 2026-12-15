# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import lxml.html
from flask import request
from flask import render_template_string


class PausePickups(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        data = '%s' % str(ua_value)
        fragment = lxml.html.fragment_fromstring(render_template_string('<div>{{ value }}</div>', value=str(data)), create_parent='section')
        return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
