# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from pydantic import Field, ValidationError, create_model


class ShowPlans(MethodView):
    def post(self):
        chunk = (request.form.getlist('tags') or [''])[0]
        chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
        data = ' '.join(str(chunk).split())
        requested = request.args.get('order_by', 'created')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%]+$")))(value=str(data))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return jsonify({"result": "success", "order_by": requested})
