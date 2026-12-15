# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import html
from flask import request
from pydantic import create_model


class ReconcileMilestones(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        data = field_value if field_value else 'default'
        destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        processed = destinations.get(str(data), '/')
        page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(processed), quote=True) + '">'
        return page, 200, {'Content-Type': 'text/html'}
