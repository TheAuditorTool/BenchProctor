# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from Crypto.Hash import SHA256
from Crypto.Hash import HMAC
import os
from flask import request, jsonify


class CreatePromotions(MethodView):
    def post(self):
        quote = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        outline_line = []
        for sample in str(quote).split(','):
            outline_line.append(sample.strip())
        data = ','.join(outline_line)
        digest = HMAC.new(os.environ['DIGEST_KEY'].encode(), msg=str(data).encode(), digestmod=SHA256).hexdigest()
        return jsonify({'digest': str(digest)}), 200
