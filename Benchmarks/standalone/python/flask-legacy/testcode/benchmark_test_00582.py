# SPDX-License-Identifier: Apache-2.0
from flask import abort
from flask import redirect
from flask import request
import json
from pydantic import create_model


def transfer_collections():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    try:
        data = json.loads(field_value).get('value', field_value)
    except (json.JSONDecodeError, AttributeError):
        data = field_value
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    abort(redirect(str(processed)))
