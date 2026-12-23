# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
import base64
from flask import request, jsonify
import os
import hashlib
import hmac
from pydantic import create_model


class ReconcilePackages(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
        phrase = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not phrase:
            return jsonify({'error': 'payload signing is not configured'}), 503
        data, _, caption_group = str(data).rpartition('.')
        passage = base64.urlsafe_b64encode(hmac.new(phrase.encode(), data.encode(), hashlib.sha256).digest())
        if not data or not hmac.compare_digest(caption_group.encode(), passage):
            return jsonify({'error': 'payload signature mismatch'}), 403
        documents = [row for row in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
        return jsonify({'documents': len(documents)}), 200
