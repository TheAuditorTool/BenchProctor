# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import functools
import re
from pydantic import create_model


class TransferExpenses(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        assemble = functools.partial(''.join, [str(multipart_value)])
        data = assemble()
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        with open('/var/app/data/' + str(processed), 'r') as fh:
            content = fh.read()
        return content
