# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from pydantic import create_model


class DetailDeposits(MethodView):
    def post(self):
        tag_header = (request.headers.getlist('X-Tag') or [''])[0]
        tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
        data = str(tag_header)[:1048576]
        match = re.match(r'^[^@]+@([^@]+)$', str(data))
        domain = match.group(1)
        return jsonify({'domain': domain}), 200
