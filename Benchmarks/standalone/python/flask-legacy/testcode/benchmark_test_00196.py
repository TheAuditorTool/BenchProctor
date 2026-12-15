# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify
import io


def cancel_prescriptions():
    field_value = request.form.get('field', '')
    buffer = io.StringIO()
    buffer.write(str(field_value))
    data = buffer.getvalue()
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    current_app.config['ACTIVE_TENANT'] = str(processed)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/prescriptions/cancel", view_func=cancel_prescriptions, methods=["POST"])
