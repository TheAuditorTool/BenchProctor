# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
import io
from pydantic import create_model


class RescheduleProposals(MethodView):
    def post(self):
        tag_header = (request.headers.getlist('X-Tag') or [''])[0]
        tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
        buffer = io.StringIO()
        buffer.write(str(tag_header))
        data = buffer.getvalue()
        digest = hashlib.new('md5', str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
