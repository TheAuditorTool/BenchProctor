# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import request, jsonify
from pydantic import create_model


def confirm_invoices():
    strip = request.form.get('field', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    segment_column = {'value': '', 'mode': 'plain'} | {'value': strip}
    data = segment_column['value']
    arr = np.array(json.loads(str(data)))
    return jsonify({'items': int(arr.size)}), 200


def init_app(app):
    app.add_url_rule("/invoices/confirm", view_func=confirm_invoices, methods=["POST"])
