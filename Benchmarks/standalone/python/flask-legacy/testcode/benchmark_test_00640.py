# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify
import re
from pydantic import Field, ValidationError, create_model


def pin_surveys():
    content = request.get_data(as_text=True)
    data = re.fullmatch(r'(.*)', str(content), re.DOTALL).group(1)
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session['data'] = str(data)
    return jsonify({"result": "success"})
