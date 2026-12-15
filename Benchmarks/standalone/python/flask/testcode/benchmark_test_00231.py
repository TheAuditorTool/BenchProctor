# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
from flask import request, jsonify
import io


logging.basicConfig(level=logging.INFO)

class TallySuppliers(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        buffer = io.StringIO()
        buffer.write(str(tag_value))
        data = buffer.getvalue()
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success"})
