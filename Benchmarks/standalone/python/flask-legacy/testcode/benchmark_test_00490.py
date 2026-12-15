# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
import base64
import pickle
from pydantic import create_model


def create_surveys():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = re.fullmatch(r'(.*)', str(tag_value), re.DOTALL).group(1)
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
