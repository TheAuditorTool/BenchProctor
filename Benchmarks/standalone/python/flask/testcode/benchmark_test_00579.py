# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
import html
from flask import request


class RateCampaigns(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        strip_value = lambda v: v.strip()
        data = strip_value(header_value)
        processed = html.escape(data)
        page = io.StringIO()
        page.writelines(['<main>', '<div>' + str(processed) + '</div>', '</main>'])
        return page.getvalue(), 200, {'Content-Type': 'text/html'}
