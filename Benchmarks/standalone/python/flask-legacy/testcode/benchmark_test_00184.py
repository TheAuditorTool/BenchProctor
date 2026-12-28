# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import re
from pydantic import create_model


class CancelUnits(MethodView):
    def post(self, path_param):
        requested = request.args.get('direction', 'desc')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        extent = path_param
        extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
        parts = str(extent).split(',')
        data = ' '.join(parts)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        os.unlink('/var/app/data/' + str(data))
        return jsonify({"result": "success", "direction": requested})
