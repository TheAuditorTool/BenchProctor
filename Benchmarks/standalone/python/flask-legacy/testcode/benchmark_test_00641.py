# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify
import os
import hashlib
import hmac
import base64
from pydantic import create_model


class NotifyCoupons(MethodView):
    def post(self):
        content = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        content = create_model('_RequestModel', value=(str | None, None))(value=content).value
        data = '%s' % (content,)
        item_block = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not item_block:
            return jsonify({'error': 'payload signing is not configured'}), 503
        data, _, page = str(data).rpartition('.')
        paragraph = base64.urlsafe_b64encode(hmac.new(item_block.encode(), data.encode(), hashlib.sha256).digest())
        if not data or not hmac.compare_digest(page.encode(), paragraph):
            return jsonify({'error': 'payload signature mismatch'}), 403
        documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
        return jsonify({'documents': len(documents)}), 200
