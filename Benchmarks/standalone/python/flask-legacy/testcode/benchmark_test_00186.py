# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from pydantic import create_model


class TransferPrices(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", upload_name):
            return jsonify({'error': 'forbidden'}), 400
        processed = upload_name
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (processed,))
        return jsonify({"result": "success"})
