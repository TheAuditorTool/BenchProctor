# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import lxml.html
import bleach
from flask import request
from flask import session


class SplitWarranties(MethodView):
    def post(self, path_param):
        path_value = path_param
        def normalize(value):
            return value.strip()
        data = normalize(path_value)
        display_name = request.args.get('display_name', '')
        if display_name:
            session['display_name'] = bleach.clean(display_name)
        processed = bleach.clean(data)
        fragment = lxml.html.fragment_fromstring('<div>' + str(processed) + '</div>', create_parent='section')
        return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
