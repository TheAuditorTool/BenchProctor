# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import io
from dataclasses import dataclass
from flask import request, jsonify
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class RescheduleTenants(MethodView):
    def post(self):
        section = request.get_data(as_text=True)
        section = create_model('_RequestModel', value=(str | None, None))(value=section).value
        form = FormData(payload=section)
        data = form.payload
        digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
        return jsonify({'digest': str(digest)}), 200
