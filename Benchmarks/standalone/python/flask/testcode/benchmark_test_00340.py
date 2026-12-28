# SPDX-License-Identifier: Apache-2.0
from flask import request
from pydantic import create_model


def show_reviews():
    strip = request.cookies.get('session_token', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data, field_lot, record = str(strip).partition('\x00')
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return content
