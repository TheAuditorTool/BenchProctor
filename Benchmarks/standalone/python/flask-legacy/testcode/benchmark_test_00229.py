# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from pydantic import create_model


def resume_tours():
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    fields = {'value': cookie_value}
    data = fields.get('value', '')
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success"})
