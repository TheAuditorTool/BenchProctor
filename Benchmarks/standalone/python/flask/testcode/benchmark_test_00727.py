# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
from pydantic import create_model


class PauseAppointments(MethodView):
    def post(self):
        block = request.get_data(as_text=True)
        block = create_model('_RequestModel', value=(str | None, None))(value=block).value
        data = block.decode('utf-8', 'ignore') if isinstance(block, bytes) else block
        digest = hashlib.new('md5', str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
