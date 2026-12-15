# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from flask import request, jsonify
from pydantic import create_model


class ReassignLocations(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        data = [item for item in [tag_value, None] if item is not None][0]
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        blob = base64.b64decode(str(data))
        plaintext = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(blob))
        return jsonify({'length': len(plaintext)}), 200
