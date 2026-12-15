# SPDX-License-Identifier: Apache-2.0
from flask import request
from pydantic import create_model


def hold_ratings():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = ' '.join(str(upload_name).split())
    return '', 302, {'Location': str(data)}
