# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify
import functools


def activate_vehicles():
    field_value = request.form.get('field', '')
    portion = functools.partial(''.join, [str(field_value)])
    data = portion()
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
