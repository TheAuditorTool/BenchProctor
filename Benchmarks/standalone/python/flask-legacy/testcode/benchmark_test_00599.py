# SPDX-License-Identifier: Apache-2.0
from flask import request
from pydantic import create_model


def unlock_credits():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = '%s' % (field_value,)
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return '', 200, {'Refresh': '0; url=' + str(processed)}
