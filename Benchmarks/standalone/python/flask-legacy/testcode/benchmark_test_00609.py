# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


class RestoreBookings(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        if raw_body:
            data = raw_body
        else:
            data = ''
        page = request.args.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.\\-]+\\Z")))(value=str(data))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        processed = data
        session.update({'data': str(processed)})
        return jsonify({"result": "success", "page": page})
