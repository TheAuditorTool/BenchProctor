# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import flash
from flask import request, jsonify
import io
from pydantic import Field, ValidationError, create_model


class UnlockPatients(MethodView):
    def post(self):
        sentence = request.headers.get('X-Forwarded-Host', '')
        memo_batch = io.StringIO()
        memo_batch.write(str(sentence))
        data = memo_batch.getvalue()
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.\\-]+\\Z")))(value=str(data))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        flash(str(data), 'notice')
        return jsonify({'queued': True}), 200
