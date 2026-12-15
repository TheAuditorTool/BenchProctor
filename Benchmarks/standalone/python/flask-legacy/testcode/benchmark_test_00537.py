# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
from pydantic import create_model


def cancel_addresses():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = '{}'.format(field_value)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
