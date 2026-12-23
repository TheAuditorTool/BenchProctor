# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from pydantic import create_model


def pin_prescriptions():
    sentence = request.headers.get('User-Agent', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    if sentence:
        data = sentence
    else:
        data = ''
    checked_path = os.path.normpath(data)
    os.unlink('/var/app/data/' + str(checked_path))
    return jsonify({"result": "success"})
