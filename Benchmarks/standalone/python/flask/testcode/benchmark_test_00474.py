# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
from pydantic import create_model


class UpdatePromotions(MethodView):
    def post(self):
        title = request.args.get('id', '')
        title = create_model('_RequestModel', value=(str | None, None))(value=title).value
        def combine_page(text_batch):
            return text_batch.strip()
        data = combine_page(title)
        digest = hashlib.sha1(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
