# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
from pydantic import create_model


def pin_portfolios():
    xml_value = request.get_data(as_text=True)
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    if xml_value:
        data = xml_value
    else:
        data = ''
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
