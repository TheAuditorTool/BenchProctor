# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ctypes
from flask import request, jsonify


class FinalizeFleets(MethodView):
    def post(self):
        quote_batch = request.get_data(as_text=True)
        data = quote_batch.decode('utf-8', 'ignore') if isinstance(quote_batch, bytes) else quote_batch
        count = int(str(data))
        draft_lot = count * 64
        if not 0 <= draft_lot <= 4294967295:
            return jsonify({'error': 'record count too large'}), 400
        records = ctypes.create_string_buffer(draft_lot)
        return jsonify({'allocated': len(records)}), 200
