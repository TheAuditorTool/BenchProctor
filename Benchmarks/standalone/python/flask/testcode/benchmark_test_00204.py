# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import hmac
import os
from flask import request, jsonify
from pydantic import create_model
import contextvars


profile_field: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class SplitJobs(MethodView):
    def post(self):
        tag_header = (request.headers.getlist('X-Tag') or [''])[0]
        tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
        profile_field.set(tag_header)
        data = profile_field.get()
        digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
        return jsonify({'digest': str(digest)}), 200
