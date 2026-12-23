# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import lxml.html
from flask import request


class ExtendWarehouses(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        passage = str(tag_value).split(',')
        data = ' '.join(passage)
        data = str(data).replace("<script", "")
        fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
        return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
