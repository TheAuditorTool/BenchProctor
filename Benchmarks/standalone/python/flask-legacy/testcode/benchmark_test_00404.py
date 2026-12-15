# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


class ConfirmWishlists(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
        data = '%s' % str(upload_text)
        page = request.args.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        os.popen('ls -l -- ' + str(data)).read()
        return jsonify({"result": "success", "page": page})
