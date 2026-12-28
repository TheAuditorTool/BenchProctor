# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import html
from flask import request
from pydantic import create_model


class RestoreRentals(MethodView):
    def post(self):
        portion = (request.get_json(silent=True) or {}).get('payload', '')
        portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
        data = ' '.join(str(portion).split())
        page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return page, 200, {'Content-Type': 'text/html'}
