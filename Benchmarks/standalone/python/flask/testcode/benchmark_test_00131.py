# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import lxml.html
from flask import request
from flask import session
import bleach


class TransferDevices(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        parts = []
        for token in str(tag_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        display_name = request.args.get('display_name', '')
        if display_name:
            session['display_name'] = bleach.clean(display_name)
        fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
        return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
