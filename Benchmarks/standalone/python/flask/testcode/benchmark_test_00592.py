# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
import re
from dataclasses import dataclass
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


@dataclass
class PortfolioPanel:
    payload: str
    content_type: str = 'text/plain'

class ReopenCustomers(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        note = PortfolioPanel(payload=multipart_value)
        data = note.payload
        requested = request.args.get('page', '')
        if requested:
            try:
                create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(requested))
            except ValidationError:
                return jsonify({'error': 'invalid input'}), 400
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success", "page": requested})
