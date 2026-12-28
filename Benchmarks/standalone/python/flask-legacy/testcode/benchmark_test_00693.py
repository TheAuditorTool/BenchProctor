# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from app_runtime import db


class SplitBatches(MethodView):
    def post(self):
        portion = request.get_data(as_text=True)
        parts = []
        for token in str(portion).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
        return jsonify({"result": "success"})
