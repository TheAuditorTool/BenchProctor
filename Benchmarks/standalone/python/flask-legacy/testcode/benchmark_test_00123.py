# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
from flask import request, jsonify
from flask import session
import re
from pydantic import Field, ValidationError, create_model


logging.basicConfig(level=logging.INFO)

class HoldLeases(MethodView):
    def post(self):
        memo = request.files['upload'].filename
        memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
        data = '%s' % (memo,)
        requested = request.args.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['sort'] = requested
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%\\-]+\\Z")))(value=str(data))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success"})
