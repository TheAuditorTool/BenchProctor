# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import io
import hmac
import os
from flask import request, jsonify
import functools


class PricePayouts(MethodView):
    def post(self):
        title = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        draft_batch = functools.partial(''.join, [str(title)])
        data = draft_batch()
        digest = hashlib.file_digest(io.BytesIO(str(data).encode()), lambda: hmac.new(os.environ['DIGEST_KEY'].encode(), digestmod='sha256')).hexdigest()
        return jsonify({'digest': str(digest)}), 200
