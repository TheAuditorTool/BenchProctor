# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import base64
import pickle
from pydantic import create_model


def suspend_plans():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    kind = 'json' if str(field_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(field_value).strip()
        case _:
            data = str(field_value)
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
