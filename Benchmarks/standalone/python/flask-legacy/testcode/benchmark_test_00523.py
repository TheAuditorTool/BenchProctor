# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import lxml.html
import html
from flask import request


class MergeAgreements(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        data = '%s' % str(tag_value)
        data = html.escape(data)
        fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
        return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
