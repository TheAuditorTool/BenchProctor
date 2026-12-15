# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import html
from flask import request
from pydantic import create_model


class UnlockForecasts(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
        match {'value': forwarded_host}:
            case {'value': data}:
                pass
        page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return page, 200, {'Content-Type': 'text/html'}
