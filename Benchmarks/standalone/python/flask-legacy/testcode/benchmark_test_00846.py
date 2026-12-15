# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from flask import request
from flask import render_template_string


class LockDepartments(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        data = ' '.join(str(json_value).split())
        page = io.StringIO()
        page.writelines(['<main>', render_template_string('<div>{{ value }}</div>', value=str(data)), '</main>'])
        return page.getvalue(), 200, {'Content-Type': 'text/html'}
