# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
from flask import request, jsonify
import re
from pydantic import create_model


class SubmitPurchases(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        data = re.fullmatch(r'(.*)', str(upload_name), re.DOTALL).group(1)
        _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        processed = _coerced
        print('user action: ' + str(processed), file=sys.stderr)
        return jsonify({"result": "success"})
